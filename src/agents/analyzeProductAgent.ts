import type { ProductAsset, ProductAnalysis } from '../types';
import { createMockAgent } from './types';

export const analyzeProductAgent = createMockAgent<ProductAsset[], ProductAnalysis>(
  'analyzeProduct',
  2000,
  () => ({
    productName: '法式复古玫瑰碎花连衣裙',
    styles: ['法式少女风', '甜美清新风', '森系复古风', '小香风轻礼服', '韩系约会穿搭'],
    targetAudience: ['18-30岁女性', '学生党', '年轻白领', '喜欢拍照打卡用户', '约会穿搭需求用户'],
    sellingPoints: ['复古碎花印花工艺', '法式方领修饰锁骨', '高腰A字版型显瘦', '柔软雪纺亲肤透气', '玫瑰暗纹高级质感'],
    generatedAt: Date.now(),
  }),
);
