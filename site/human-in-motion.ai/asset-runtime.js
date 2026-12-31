/**
 * Asset loading runtime for the Human in Motion application.
 *
 * The downloaded site stores several large binary assets as JSON envelopes.
 * This module keeps the original fetch compatibility layer, but gives the
 * decompression, prefetch, retry, and progress behavior explicit names.
 */

const assetProgress = { n: 0 };
const originalFetch = globalThis.fetch.bind(globalThis);
const pendingAssetRequests = new Map();

function resolveAssetUrl(resource) {
  return new URL(resource?.url ?? resource, document.baseURI).href;
}

function isPackedAsset(resource) {
  return /\.(bin|clip)$/.test(resource);
}

async function decompressDeflateRaw(bytes) {
  return new Uint8Array(
    await new Response(
      new Blob([bytes])
        .stream()
        .pipeThrough(new DecompressionStream("deflate-raw")),
    ).arrayBuffer(),
  );
}

function applyPredictiveFilter(source, target, channelCount, stride, scale) {
  const rowLength = target.length / channelCount;

  for (let channel = 0; channel < channelCount; channel += 1) {
    for (
      let index = channel, sourceIndex = channel * rowLength;
      index < target.length;
      index += channelCount, sourceIndex += 1
    ) {
      const hasPreviousPixel = index % stride >= channelCount;
      const left = hasPreviousPixel
        ? target[index - channelCount]
        : index >= stride
          ? 128
          : 128;
      const above = index >= stride ? target[index - stride] : left;
      const upperLeft =
        hasPreviousPixel && index >= stride
          ? target[index - stride - channelCount]
          : above;
      const encodedDelta = source[sourceIndex];
      const prediction =
        (upperLeft >= left && upperLeft >= above
          ? Math.min(left, above)
          : upperLeft <= left && upperLeft <= above
            ? Math.max(left, above)
            : left + above - upperLeft) +
        ((encodedDelta >>> 1) ^ -(encodedDelta & 1)) * scale;

      target[index] =
        scale === 1 ? prediction : Math.min(255, Math.max(0, prediction));
    }
  }
}

async function decodePackedBuffer({ size, list, same = [] }, compressedBytes) {
  const outputBuffer = new ArrayBuffer(size);
  const outputBytes = new Uint8Array(outputBuffer);
  let compressedOffset = 0;
  const decodedParts = list.map((entry) => {
    const compressedPart = compressedBytes.subarray(
      compressedOffset,
      compressedOffset + entry[5],
    );
    compressedOffset += entry[5];
    return decompressDeflateRaw(compressedPart);
  });

  for (const [index, [format, offset, length, stride, delta, , bias, scale, mode = 0]] of list.entries()) {
    let decoded = await decodedParts[index];
    const componentCount = format === "q2" ? 2 : Number(format[1]);

    if (mode > 1) {
      applyPredictiveFilter(
        decoded,
        outputBytes.subarray(offset, offset + length),
        stride,
        mode,
        scale,
      );
      continue;
    }

    if (mode) {
      const reordered = new Uint8Array(decoded.length);
      const planeLength = length / stride;
      let decodedOffset = 0;
      for (let component = 0; component < componentCount; component += 1) {
        for (let plane = 0; plane < stride; plane += 1) {
          for (let item = 0, outputIndex = component * length + plane; item < planeLength; item += 1, outputIndex += stride) {
            reordered[outputIndex] = decoded[decodedOffset];
            decodedOffset += 1;
          }
        }
      }
      decoded = reordered;
    }

    if (componentCount === 1 && !delta) {
      outputBytes.set(decoded, offset);
      continue;
    }

    const decodedValues =
      componentCount === 1
        ? new Uint8Array(length)
        : componentCount === 2
          ? new Uint16Array(length)
          : new Uint32Array(length);
    const secondPlane = 2 * length;
    const thirdPlane = 3 * length;

    if (componentCount === 1) {
      for (let item = 0; item < length; item += 1) {
        const value = decoded[item];
        decodedValues[item] =
          ((value >>> 1) ^ -(value & 1)) +
          (item < stride ? 0 : decodedValues[item - stride]);
      }
    } else if (componentCount === 2) {
      if (delta) {
        for (let item = 0; item < length; item += 1) {
          const value = decoded[item] | (decoded[length + item] << 8);
          decodedValues[item] =
            ((value >>> 1) ^ -(value & 1)) +
            (item < stride ? 0 : decodedValues[item - stride]);
        }
      } else {
        for (let item = 0; item < length; item += 1) {
          decodedValues[item] = decoded[item] | (decoded[length + item] << 8);
        }
      }
    } else if (delta) {
      for (let item = 0; item < length; item += 1) {
        const value =
          decoded[item] |
          (decoded[length + item] << 8) |
          (decoded[secondPlane + item] << 16) |
          (decoded[thirdPlane + item] << 24);
        decodedValues[item] =
          ((value >>> 1) ^ -(value & 1)) +
          (item < stride ? 0 : decodedValues[item - stride]);
      }
    } else {
      for (let item = 0; item < length; item += 1) {
        decodedValues[item] =
          decoded[item] |
          (decoded[length + item] << 8) |
          (decoded[secondPlane + item] << 16) |
          (decoded[thirdPlane + item] << 24);
      }
    }

    for (let pass = 1; pass < delta; pass += 1) {
      for (let item = stride; item < length; item += 1) {
        decodedValues[item] += decodedValues[item - stride];
      }
    }

    if (format === "q2") {
      const quantized = new Float32Array(length);
      for (let item = 0; item < length; item += 1) {
        quantized[item] = bias + scale * decodedValues[item];
      }
      outputBytes.set(new Uint8Array(quantized.buffer), offset);
    } else {
      outputBytes.set(new Uint8Array(decodedValues.buffer), offset);
    }
  }

  for (const { to, n, idx, from, skip } of same) {
    const destination = new Uint32Array(outputBuffer, to, n);
    const indices = new Uint32Array(outputBuffer, idx[0], idx[1]);
    const source = new Uint32Array(outputBuffer, from[0], from[1]);
    let skipIndex = 0;
    let sourceIndex = 0;

    for (let item = 0; item < n; item += 3) {
      if (destination[item] || destination[item + 1] || destination[item + 2]) {
        continue;
      }
      for (; skipIndex < skip.length && skip[skipIndex][0] === sourceIndex; ) {
        sourceIndex += skip[skipIndex][1];
        skipIndex += 1;
      }
      for (let component = 0; component < 3; component += 1) {
        destination[item + component] = source[3 * sourceIndex + component];
      }
      sourceIndex += 1;
    }
  }

  return outputBuffer;
}

function bytesToBase64(bytes) {
  if (bytes.toBase64) return bytes.toBase64();

  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 32768) {
    binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + 32768));
  }
  return btoa(binary);
}

async function decodeJsonSegments(header, compressedBytes) {
  const decodedBuffer = await decodePackedBuffer(header, compressedBytes);
  const replacer = (key, value) => {
    if (typeof value !== "string" || value[0] !== "\u0001") return value;
    const [offset, length] = header.segs[Number(value.slice(1))];
    return bytesToBase64(new Uint8Array(decodedBuffer, offset, length));
  };
  return JSON.stringify(header.json, replacer);
}

async function retryRequest(request) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await request();
    } catch (error) {
      if (attempt === 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, 700 << attempt));
    }
  }
}

async function fetchWithProgress(resource, options) {
  return retryRequest(async () => {
    const response = await originalFetch(resource, options);
    if (response.status > 499 || response.status === 429) {
      throw new Error(`${resolveAssetUrl(resource).split("/").pop()} ${response.status}`);
    }
    if (!response.ok || !response.body) return response;

    const reader = response.body.getReader();
    const chunks = [];
    let bytesRead = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        bytesRead += value.length;
        assetProgress.n += value.length;
      }
    } catch (error) {
      assetProgress.n -= bytesRead;
      throw error;
    }

    return new Response(new Blob(chunks), {
      status: response.status,
      headers: response.headers,
    });
  });
}

export function prefetchAssets(resources) {
  for (const resource of resources) {
    const url = resolveAssetUrl(isPackedAsset(resource) ? `${resource}.json` : resource);
    pendingAssetRequests.set(
      url,
      fetchWithProgress(url, { priority: "low" }).catch(() => null),
    );
  }
}

async function fetchAsset(resource, options) {
  const url = resolveAssetUrl(resource);
  const prefetched = pendingAssetRequests.get(url);
  pendingAssetRequests.delete(url);
  return (await prefetched) ?? fetchWithProgress(resource, options);
}

function decodeBase64(value) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(value);
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

globalThis.fetch = async (resource, options) => {
  const resourceString = String(resource?.url ?? resource);
  const packed = isPackedAsset(resourceString);
  if (!packed && !/face_v\d+\.json$/.test(resourceString)) {
    return fetchAsset(resource, options);
  }

  const response = await fetchAsset(packed ? `${resourceString}.json` : resource, options);
  if (!response.ok) return packed ? fetchAsset(resource, options) : response;

  const envelope = await response.json();
  const packedAsset = Array.isArray(envelope) && envelope[0];
  if (!packedAsset) return new Response(JSON.stringify(envelope));

  const bytes = decodeBase64(packedAsset.base64);
  const body = packedAsset.head
    ? packedAsset.head.json
      ? await decodeJsonSegments(packedAsset.head, bytes)
      : await decodePackedBuffer(packedAsset.head, bytes)
    : bytes;

  return new Response(body, { status: 200 });
};

export { assetProgress, retryRequest };
