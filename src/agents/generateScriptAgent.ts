import type { ProductAnalysis, Avatar, Scene } from '../types';
import { createMockAgent } from './types';

interface ScriptInput {
  analysis: ProductAnalysis;
  avatar: Avatar;
  scene: Scene;
}

export const generateScriptAgent = createMockAgent<ScriptInput, string>(
  'generateScript',
  1800,
  ({ analysis, avatar, scene }) => {
    const points = analysis.sellingPoints
      .map((p, i) => `${i + 1}. ${p}`)
      .join('\n');

    return `大家好，欢迎来到${avatar.name}的直播间！今天在${scene.name}给大家带来一款超值好物！

${points}

现在下单不仅享受直播间专属优惠，还有更多惊喜等着你！赶紧点击下方链接下单吧，数量有限，先到先得！`;
  },
);
