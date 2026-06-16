export type Platform = "抖音" | "小红书" | "视频号" | "B站";

export type VideoStyle =
  | "真人短剧"
  | "动物拟人"
  | "职场吐槽"
  | "家庭对话"
  | "情侣对话"
  | "微信聊天截图"
  | "动画短片"
  | "脱口秀";

export type VideoDuration = "10 秒" | "15 秒" | "30 秒" | "60 秒";

export type Tone = "冷幽默" | "夸张" | "接地气" | "毒舌" | "温和" | "反转强";

export type GenerateVideoPlanInput = {
  joke: string;
  platform?: Platform | string;
  style?: VideoStyle | string;
  duration?: VideoDuration | string;
  tone?: Tone | string;
};

export type JokeAnalysis = {
  jokeType: string[];
  conflict: string;
  twist: string;
  suitableFormats: string[];
  viralScore: number;
  improvementSuggestions: string[];
};

export type CreativeDirection = {
  name: string;
  format: string;
  platform: string;
  pros: string[];
  risks: string[];
  score: number;
};

export type ScriptDialogue = {
  character: string;
  line: string;
};

export type RecommendedScript = {
  title: string;
  duration: string;
  characters: string[];
  scene: string;
  hook: string;
  dialogue: ScriptDialogue[];
  endingTwist: string;
  screenText: string;
  bgmSuggestion: string;
  pacing: string;
};

export type StoryboardShot = {
  shotNumber: number;
  duration: string;
  visual: string;
  action: string;
  dialogue: string;
  subtitle: string;
  soundEffect: string;
  aiVideoPrompt: string;
};

export type PublishingAssets = {
  titles: string[];
  coverTexts: string[];
  commentPrompts: string[];
  hashtags: string[];
  description: string;
};

export type AiPrompts = {
  chinesePrompt: string;
  englishPrompt: string;
  characterConsistency: string;
  sceneConsistency: string;
  stylePrompt: string;
  negativePrompt: string;
};

export type VideoPlan = {
  jokeAnalysis: JokeAnalysis;
  creativeDirections: CreativeDirection[];
  recommendedScript: RecommendedScript;
  storyboard: StoryboardShot[];
  publishingAssets: PublishingAssets;
  aiPrompts: AiPrompts;
};
