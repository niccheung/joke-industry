import type { GenerateVideoPlanInput, VideoPlan } from "@/types/videoPlan";

export type GenerationHistoryRecord = {
  id: string;
  createdAt: string;
  input: Required<GenerateVideoPlanInput>;
  output: VideoPlan;
};
