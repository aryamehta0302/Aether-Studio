import type { AIJudgeInterface } from '../providers/base';

export const judgeArchitecture: AIJudgeInterface = {
  async evaluate() {
    return {
      score: 0,
      notes: ['Judge architecture is scaffolded only in Milestone 1.']
    };
  }
};
