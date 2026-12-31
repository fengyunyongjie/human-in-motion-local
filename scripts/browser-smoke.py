#!/usr/bin/env python3
"""Run a browser-level smoke test against the local Human in Motion mirror."""

from __future__ import annotations

import argparse
import socket
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

from playwright.sync_api import TimeoutError as PlaywrightTimeoutError
from playwright.sync_api import sync_playwright


REPO_ROOT = Path(__file__).resolve().parents[1]
SITE_ROOT = REPO_ROOT / "site" / "human-in-motion.ai"
CHINESE_TITLE = "\u4eba\u4f53\u8fd0\u52a8"


def free_port() -> int:
    with socket.socket() as server_socket:
        server_socket.bind(("127.0.0.1", 0))
        return server_socket.getsockname()[1]


def wait_for_server(url: str, timeout: float = 10) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1) as response:
                if response.status < 400:
                    return
        except OSError:
            time.sleep(0.1)
    raise RuntimeError(f"local server did not start: {url}")


def start_server(port: int) -> subprocess.Popen[str]:
    process = subprocess.Popen(
        [
            sys.executable,
            "-m",
            "http.server",
            str(port),
            "--bind",
            "127.0.0.1",
            "--directory",
            str(SITE_ROOT),
        ],
        cwd=REPO_ROOT,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        text=True,
    )
    wait_for_server(f"http://127.0.0.1:{port}/")
    return process


def run_smoke_test(base_url: str, timeout_ms: int) -> None:
    console_errors: list[str] = []
    page_errors: list[str] = []
    failed_requests: list[str] = []
    bad_responses: list[str] = []

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        page = browser.new_page(locale="en-US")

        page.on(
            "console",
            lambda message: console_errors.append(message.text)
            if message.type == "error"
            else None,
        )
        page.on("pageerror", lambda error: page_errors.append(str(error)))
        page.on(
            "requestfailed",
            lambda request: failed_requests.append(
                f"{request.url}: {request.failure}"
            ),
        )

        def record_bad_response(response) -> None:
            if response.status >= 400 and response.url.startswith(base_url):
                bad_responses.append(f"{response.status} {response.url}")

        page.on("response", record_bad_response)

        page.goto(base_url, wait_until="domcontentloaded", timeout=timeout_ms)
        if page.title() != "Human in Motion":
            raise AssertionError(f"unexpected initial title: {page.title()!r}")

        language_select = page.locator("#language-select")
        language_select.wait_for(state="visible", timeout=timeout_ms)
        language_select.select_option("zh-CN")
        page.wait_for_function(
            "title => document.title === title",
            arg=CHINESE_TITLE,
            timeout=timeout_ms,
        )

        muscles_button = page.locator("#look-inside")
        bones_button = page.locator("#look-skel")
        muscles_button.wait_for(state="visible", timeout=timeout_ms)
        bones_button.wait_for(state="visible", timeout=timeout_ms)

        muscles_button.click(no_wait_after=True)
        page.wait_for_timeout(2500)
        bones_button.click(no_wait_after=True)
        page.wait_for_timeout(2500)

        message = page.locator("#msg").inner_text().strip()
        if "\u65e0\u6cd5\u52a0\u8f7d" in message or "Could not load" in message:
            raise AssertionError(f"anatomy resource error: {message}")

        browser.close()

    failures = console_errors + page_errors + failed_requests + bad_responses
    if failures:
        details = "\n".join(f"- {failure}" for failure in failures)
        raise AssertionError(f"browser smoke test detected failures:\n{details}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", help="existing site URL; otherwise start a server")
    parser.add_argument(
        "--timeout-ms", type=int, default=45_000, help="per-step timeout"
    )
    args = parser.parse_args()

    server = None
    try:
        base_url = args.url or f"http://127.0.0.1:{free_port()}/"
        if server is None and args.url is None:
            server = start_server(int(base_url.rsplit(":", 1)[1].rstrip("/")))
        run_smoke_test(base_url, args.timeout_ms)
        print("[browser-smoke] language switch and anatomy controls passed")
        return 0
    except (AssertionError, PlaywrightTimeoutError, RuntimeError) as error:
        print(f"[browser-smoke] {error}", file=sys.stderr)
        return 1
    finally:
        if server is not None:
            server.terminate()
            try:
                server.wait(timeout=5)
            except subprocess.TimeoutExpired:
                server.kill()


if __name__ == "__main__":
    raise SystemExit(main())
