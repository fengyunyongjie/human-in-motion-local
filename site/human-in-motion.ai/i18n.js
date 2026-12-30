/** Lightweight locale switcher for the static controls and dynamic labels. */
const STORAGE_KEY = "him-language";

const phrases = {
  "Human in Motion": "人体运动",
  Loading: "加载中",
  "Getting ready": "准备中",
  Language: "语言",
  "Music is on. Tap the page to hear it": "音乐已开启。点击页面播放",
  Music: "音乐",
  Pause: "暂停",
  "Half speed": "半速",
  "Turn the light": "调整灯光",
  Moves: "动作",
  Camera: "摄像机",
  Body: "身体",
  Credits: "致谢",
  Go: "开始",
  Sway: "摆动",
  Less: "少",
  More: "多",
  Walk: "走路",
  Run: "跑步",
  Auto: "自动",
  "Arms up": "举臂",
  Squat: "深蹲",
  "Side bend": "侧弯",
  "One leg": "单腿",
  Lunge: "弓步",
  Tiptoe: "踮脚",
  "Two-arm curl": "双臂弯举",
  "One-arm curl": "单臂弯举",
  "Two-arm": "双臂",
  "One-arm": "单臂",
  curl: "弯举",
  "Push-up": "俯卧撑",
  Jump: "跳跃",
  "Jump rope": "跳绳",
  Wave: "挥手",
  Follow: "跟随",
  Orbit: "环绕",
  "2 views": "双视图",
  Full: "全身",
  Front: "正面",
  Side: "侧面",
  Back: "背面",
  Face: "面部",
  Low: "低位",
  High: "高位",
  "Close up": "特写",
  "Upper body": "上半身",
  Arms: "手臂",
  Torso: "躯干",
  Hips: "髋部",
  Thighs: "大腿",
  Calves: "小腿",
  Feet: "脚部",
  Neck: "颈部",
  Muscles: "肌肉",
  Bones: "骨骼",
  "Look inside": "查看内部",
  "Look inside, second view": "查看内部，第二视图",
  "Set each part": "分别设置部位",
  Parts: "部位",
  Softness: "柔软度",
  Firm: "硬",
  Soft: "软",
  "Settle time": "稳定时间",
  Short: "短",
  Long: "长",
  "Terms of use": "使用条款",
  "Credits and licenses": "致谢与许可",
  "Human in Motion is a free 3D demo. By using it, you agree to these terms.":
    "Human in Motion 是一个免费的 3D 演示。使用该页面即表示您同意这些条款。",
  "You may": "你可以",
  "Open and play with the page, and share its link.":
    "打开并体验此页面，也可以分享它的链接。",
  "Post screenshots and screen recordings of it, if you name “Human in Motion” and do not present it as your own work.":
    "可以发布截图和录屏，但请注明“Human in Motion”，不要将其呈现为自己的作品。",
  "You may not": "你不可以",
  "Copy, change, re-upload or sell our parts of the page: the code, the 3D body, the clothes, the hair, the pictures and the motion data.":
    "不得复制、修改、重新上传或出售页面的组成部分，包括代码、3D 身体、衣物、头发、图片和动作数据。",
  "Take them out of the page to use them in another product, or to train an AI model.":
    "不得将这些内容从页面中提取出来用于其他产品，或用于训练 AI 模型。",
  "Remove the credits or the license notes.": "不得移除致谢或许可说明。",
  "Where the law gives you a right that these terms cannot take away, you keep it.":
    "如果法律赋予你的权利无法被这些条款剥夺，你仍保有该权利。",
  "Parts made by others": "他人制作的部分",
  "Some parts come from other people and keep their own licenses. They are listed under Credits on the page. Where such a license lets you do more than these terms, the license wins. In particular, you may copy, share and adapt the muscle and bone shapes and the soft body data, also for commercial use, under":
    "部分内容来自其他创作者，并保留其各自的许可。它们列在页面的“致谢”中。如果相关许可允许的范围比这些条款更宽，以该许可为准。特别是，肌肉和骨骼形状以及软体数据可以依据",
  ". The files are listed": "。文件列在",
  here: "这里",
  ". The same license covers any other part of the page, and any picture of it, as far as it is an adaptation of those shapes.":
    "。同一许可也涵盖页面中的其他部分及其图片，只要它们是这些形状的衍生作品。",
  "If we later publish a part of our own under another license, such as an open source license, that license applies to what we publish there.":
    "如果我们日后以其他许可（例如开源许可）发布自有部分，该许可适用于所发布的内容。",
  "No warranty": "不提供保证",
  "The demo is provided as it is, without any warranty. It is not medical, training or safety advice. We are not liable for damage that comes from using it, except for damage that we cause on purpose or by gross negligence, and except where the law does not allow this limit. We may change or stop it at any time.":
    "本演示按现状提供，不作任何保证。它不是医疗、训练或安全建议。对于使用本演示造成的损害，我们不承担责任；但故意或重大过失造成的损害，以及法律不允许限制责任的情形除外。我们可以随时修改或停止提供本演示。",
  Contact: "联系",
  "© 2026 @eichiyorozu. All rights not given here are reserved.":
    "© 2026 @eichiyorozu。除本页明确授予的权利外，其他权利均予保留。",
  "Weight in each hand": "每只手的重量",
  Paused: "已暂停",
  Resting: "休息中",
  "Try again": "重试",
  "Could not load the page. Check the connection.":
    "无法加载页面，请检查连接。",
  "This page needs a newer browser: Safari 16.4, Chrome 103 or Firefox 113, or later.":
    "此页面需要更新的浏览器：Safari 16.4、Chrome 103 或 Firefox 113 及以上版本。",
  "The 3D view stopped. This can happen when memory is low.":
    "3D 视图已停止，这可能是因为内存不足。",
  "Walks straight on. The hips turn, and the thighs and calves shake.":
    "直线行走。髋部转动，大腿和小腿随之摆动。",
  "Runs straight on. Thighs, hips and chest shake at each landing.":
    "直线奔跑。每次落地时，大腿、髋部和胸部都会晃动。",
  "the waist and the raised arm.": "腰部和抬起的手臂。",
  "hips, back of the thigh, and the ankle that keeps the balance.":
    "髋部、大腿后侧，以及维持平衡的脚踝。",
  "front of the thighs, and hips.": "大腿前侧和髋部。",
  "calves and the tendon above the heel.": "小腿和脚跟上方的肌腱。",
  "both arms lift the dumbbells together.": "双臂同时举起哑铃。",
  "one arm lifts a dumbbell while the other waits.":
    "一只手臂举起哑铃，另一只手臂等待。",
  "back of the arms, shoulders and chest.": "手臂后侧、肩部和胸部。",
  "thighs and calves push off. Chest and hips shake on landing.":
    "大腿和小腿蹬地发力，落地时胸部和髋部晃动。",
  "calves, arms and chest shake again and again.": "小腿、手臂和胸部反复晃动。",
  "the shoulder and upper arm hold the hand up, and the elbow swings it.":
    "肩部和上臂抬起手，肘部带动手臂摆动。",
  "Muscles. Tendons. Physics.": "肌肉、肌腱与物理",
  "No motion capture playback.": "不是动作捕捉回放。",
  "Muscles and bones: Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0. Reshaped to fit this body, same license.":
    "肌肉和骨骼：Écorché（github.com/Charleeh/ecorche），CC BY-SA 4.0。基于 BodyParts3D（生命科学数据库中心，CC BY 4.0）和 Gauthier Kervyn 的 Z-Anatomy（CC BY-SA 4.0）。已重新塑形以适配本角色，遵循相同许可。",
};

const reversePhrases = new Map();
for (const [english, chinese] of Object.entries(phrases)) {
  reversePhrases.set(english, { english, chinese });
  reversePhrases.set(chinese, { english, chinese });
}

function getLocale() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "zh-CN") return saved;
  return navigator.language.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
}

function translateValue(value, locale) {
  const trimmed = value.trim();
  const phrase = reversePhrases.get(trimmed);
  if (!phrase) return value;
  const leading = value.slice(0, value.indexOf(trimmed));
  const trailing = value.slice(value.indexOf(trimmed) + trimmed.length);
  return (
    leading + (locale === "zh-CN" ? phrase.chinese : phrase.english) + trailing
  );
}

function translateText(root, locale) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (
        !node.nodeValue.trim() ||
        node.parentElement?.closest("script,style,select,option")
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const translated = translateValue(node.nodeValue, locale);
    if (translated !== node.nodeValue) node.nodeValue = translated;
  }
}

function translateAttributes(root, locale) {
  const elements = root.querySelectorAll(
    "[title],[aria-label],[aria-valuetext],[placeholder]",
  );
  for (const element of elements) {
    for (const attribute of [
      "title",
      "aria-label",
      "aria-valuetext",
      "placeholder",
    ]) {
      if (element.hasAttribute(attribute)) {
        const current = element.getAttribute(attribute);
        const translated = translateValue(current, locale);
        if (translated !== current) element.setAttribute(attribute, translated);
      }
    }
  }
}

function applyLocale(locale) {
  document.documentElement.lang = locale;
  document.title = locale === "zh-CN" ? "人体运动" : "Human in Motion";
  const selector = document.getElementById("language-select");
  if (selector) selector.value = locale;
  translateText(document.body, locale);
  translateAttributes(document.body, locale);
  localStorage.setItem(STORAGE_KEY, locale);
}

let pending = false;
function scheduleLocale(locale) {
  if (pending) return;
  pending = true;
  queueMicrotask(() => {
    pending = false;
    applyLocale(locale);
  });
}

const initialLocale = getLocale();
const selector = document.getElementById("language-select");
selector?.addEventListener("change", () => applyLocale(selector.value));
applyLocale(initialLocale);

const observer = new MutationObserver(() => scheduleLocale(getLocale()));
observer.observe(document.body, { childList: true, subtree: true });
