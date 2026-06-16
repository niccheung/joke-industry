import type { GenerateVideoPlanInput, VideoPlan } from "@/types/videoPlan";

const DEFAULT_JOKE = "一个人突然发现生活里最荒诞的事，往往来自最熟悉的人。";

function normalizeInput(input: GenerateVideoPlanInput): Required<GenerateVideoPlanInput> {
  return {
    joke: input.joke.trim() || DEFAULT_JOKE,
    platform: input.platform || "抖音",
    style: input.style || "真人短剧",
    duration: input.duration || "30 秒",
    tone: input.tone || "反转强",
  };
}

function extractKeywords(joke: string) {
  const cleaned = joke.replace(/[，。！？、,.!?：:；;]/g, " ");
  const words = cleaned.split(/\s+/).filter(Boolean);
  return words.slice(0, 4);
}

export function generateVideoPlan(input: GenerateVideoPlanInput): VideoPlan {
  const { joke, platform, style, duration, tone } = normalizeInput(input);
  const keywords = extractKeywords(joke);
  const keywordText = keywords.length > 0 ? keywords.join(" / ") : "生活反差";
  const isWorkplace = /老板|公司|同事|上班|工资|加班/.test(joke);
  const isFamily = /妈|爸|家|孩子|亲戚/.test(joke);
  const scene = isWorkplace ? "办公室茶水间" : isFamily ? "家里客厅" : "朋友聚会的餐桌旁";
  const lead = isWorkplace ? "打工人" : isFamily ? "子女" : "主角";
  const opponent = isWorkplace ? "老板" : isFamily ? "家人" : "朋友";

  return {
    jokeAnalysis: {
      jokeType: ["生活吐槽", "身份反差", tone],
      conflict: `核心冲突来自「${joke}」里双方对同一件事的解释权争夺：${lead}想把话题轻轻推回去，${opponent}却用更狠的逻辑完成反击。`,
      twist: `反转点在最后一句把前面的抱怨重新解释成一种“研究”或“合理化”，让观众意识到被吐槽的人其实早就准备好了回击。`,
      suitableFormats: [style, "快节奏对话短剧", "屏幕大字吐槽"],
      viralScore: 8,
      improvementSuggestions: [
        "开头 2 秒直接抛出原梗里的冲突，不要铺垫太久。",
        `字幕突出关键词：${keywordText}，让用户扫一眼就能进入语境。`,
        "结尾停顿半拍，留出观众反应和转发吐槽的空间。",
      ],
    },
    creativeDirections: [
      {
        name: "正面硬刚版",
        format: `${style}，双人近景对话`,
        platform,
        pros: ["拍摄成本低", "冲突清楚", "适合强节奏剪辑"],
        risks: ["表演太平会削弱反转", "需要演员把停顿演准"],
        score: 9,
      },
      {
        name: "内心 OS 版",
        format: "现实对话 + 内心弹幕",
        platform: platform === "小红书" ? "小红书" : platform,
        pros: ["字幕信息密度高", "容易做二次共鸣", "适合评论区接梗"],
        risks: ["屏幕文字过多会影响观看", "节奏需要控制在前 5 秒起势"],
        score: 8,
      },
      {
        name: "夸张审判版",
        format: "把生活场景拍成小型法庭或会议",
        platform: platform === "B站" ? "B站" : "抖音",
        pros: ["视觉记忆点强", "适合系列化", "能放大荒诞感"],
        risks: ["布景稍复杂", "过度夸张可能稀释原梗真实感"],
        score: 7,
      },
    ],
    recommendedScript: {
      title: `当我试图反击，结果被一句话反杀`,
      duration,
      characters: [lead, opponent],
      scene,
      hook: `屏幕大字先出：“${joke}”`,
      dialogue: [
        { character: opponent, line: joke.split("，")[0] || `你最近这个状态不太对。` },
        { character: lead, line: `我本来想解释一下，但突然发现这话我好像也能反问。` },
        { character: lead, line: `那你自己这样做的时候，又算什么？` },
        { character: opponent, line: `我这不是一样，我是在研究你为什么会这样。` },
      ],
      endingTwist: `${lead}沉默看镜头，屏幕出现“原来我才是实验样本”。`,
      screenText: "有些反击，说出口就已经输了。",
      bgmSuggestion: "轻快但带停顿感的喜剧 BGM，结尾加一声短促定音。",
      pacing: "0-2 秒抛梗，3-12 秒来回对话，13-22 秒升级冲突，最后 3 秒给反杀和表情停顿。",
    },
    storyboard: [
      {
        shotNumber: 1,
        duration: "0-2 秒",
        visual: `${scene}，${lead}低头做自己的事，${opponent}突然入画。`,
        action: `${opponent}用一句话打断现场。`,
        dialogue: joke,
        subtitle: joke,
        soundEffect: "轻微暂停音效",
        aiVideoPrompt: `${scene}, Chinese short drama, two characters, natural light, comedic tension, opening hook`,
      },
      {
        shotNumber: 2,
        duration: "3-8 秒",
        visual: `${lead}抬头，表情从无辜变成想反击。`,
        action: `${lead}向前一步，准备把逻辑推回去。`,
        dialogue: "那你这样做的时候怎么说？",
        subtitle: "那你这样做的时候怎么说？",
        soundEffect: "轻快鼓点",
        aiVideoPrompt: `close-up of ${lead}, surprised then confident, Chinese comedy short video`,
      },
      {
        shotNumber: 3,
        duration: "9-15 秒",
        visual: `${opponent}几乎不思考，淡定反问。`,
        action: `${opponent}放下手里的东西，看向镜头。`,
        dialogue: "我是在研究你为什么会这样。",
        subtitle: "我是在研究你为什么会这样。",
        soundEffect: "反转提示音",
        aiVideoPrompt: `calm comeback moment, Chinese family or workplace comedy, medium shot`,
      },
      {
        shotNumber: 4,
        duration: "16-23 秒",
        visual: `${lead}僵住，背景轻微虚化，屏幕大字弹出。`,
        action: `${lead}缓慢转头看镜头。`,
        dialogue: "所以我才是研究对象？",
        subtitle: "所以我才是研究对象？",
        soundEffect: "空气凝固音",
        aiVideoPrompt: `awkward silence, comedic reaction shot, bold Chinese captions, vertical video`,
      },
      {
        shotNumber: 5,
        duration: "24-30 秒",
        visual: `两人同框，${opponent}继续淡定，${lead}彻底放弃解释。`,
        action: "镜头快速推近到主角无语表情。",
        dialogue: "这家我是一秒也待不下去了。",
        subtitle: "这家我是一秒也待不下去了。",
        soundEffect: "收尾定音 + 轻笑声",
        aiVideoPrompt: `final punchline, vertical short video, expressive reaction, clean indoor scene`,
      },
    ],
    publishingAssets: {
      titles: [
        "本来想反击，结果被一句话反杀",
        `这句「${keywordText}」真的太真实了`,
        "有些人不是不会吵架，是段位太高",
      ],
      coverTexts: ["一句话给我整沉默了", "反击失败现场", "原来我才是素材"],
      commentPrompts: [
        "你也遇到过这种反杀吗？",
        "把你家最会接话的人交出来。",
        "这段适合拍成哪个版本？",
      ],
      hashtags: ["#梗工厂", "#生活梗", "#短视频脚本", "#反转短剧", "#搞笑日常"],
      description: `一个来自生活的梗：「${joke}」。适合做成 ${duration} 的${style}，重点放在快速冲突和最后反杀。`,
    },
    aiPrompts: {
      chinesePrompt: `竖屏短视频，${scene}，${style}风格，${lead}和${opponent}围绕“${joke}”展开快节奏对话，前半段真实生活吐槽，后半段一句话反转，表情自然，字幕清晰，节奏紧凑，适合${platform}发布。`,
      englishPrompt: `Vertical short video in a Chinese everyday comedy style. Scene: ${scene}. Two characters, ${lead} and ${opponent}, have a fast-paced conversation based on this joke: "${joke}". The first half builds a relatable conflict, and the ending delivers a sharp twist. Natural acting, clear captions, tight pacing, suitable for ${platform}.`,
      characterConsistency: `${lead}保持普通年轻人的日常穿搭，表情变化明显；${opponent}保持淡定、压迫感轻微但不夸张。`,
      sceneConsistency: `${scene}贯穿全片，镜头在近景和中景之间切换，避免频繁换场。`,
      stylePrompt: `${tone}，节奏快，画面干净，字幕醒目，表演贴近日常但结尾稍微夸张。`,
      negativePrompt: "不要恐怖氛围，不要低清画质，不要夸张畸形表情，不要杂乱背景，不要无关路人，不要英文字幕覆盖中文内容。",
    },
  };
}
