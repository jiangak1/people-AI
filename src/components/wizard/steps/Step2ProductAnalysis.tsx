import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useWizardStore } from '../../../store/wizardStore';
import { useAutoTrigger } from '../../../hooks/useAutoTrigger';
import { analyzeProductAgent } from '../../../agents/analyzeProductAgent';
import { LoadingSpinner } from '../../shared/LoadingSpinner';

export function Step2ProductAnalysis() {
  const assets = useWizardStore((s) => s.productAssets);
  const analysis = useWizardStore((s) => s.productAnalysis);
  const isAnalyzing = useWizardStore((s) => s.isAnalyzing);
  const analysisComplete = useWizardStore((s) => s.analysisComplete);
  const setIsAnalyzing = useWizardStore((s) => s.setIsAnalyzing);
  const setProductAnalysis = useWizardStore((s) => s.setProductAnalysis);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useAutoTrigger(analysisComplete, isAnalyzing, async () => {
    setIsAnalyzing(true);
    const result = await analyzeProductAgent.execute(assets);
    setProductAnalysis(result);
  });

  useEffect(() => {
    if (analysis && sectionsRef.current) {
      const items = sectionsRef.current.querySelectorAll('.analysis-item');
      gsap.from(items, {
        autoAlpha: 0,
        y: 12,
        duration: 0.25,
        stagger: 0.06,
        ease: 'power2.out',
      });
    }
  }, [analysis]);

  const handleRegenerate = async () => {
    setIsAnalyzing(true);
    const result = await analyzeProductAgent.execute(assets);
    setProductAnalysis(result);
  };

  return (
    <div className="w-full">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI 商品分析</h1>
          <p className="text-sm text-slate-500 mt-1">基于已上传的 {assets.length} 张商品图，AI 自动分析商品</p>
        </div>
        {analysis && !isAnalyzing && (
          <button
            className="flex items-center space-x-2 px-4 py-2 rounded-full border border-slate-200 text-slate-500 text-xs hover:bg-slate-50 hover:text-brand hover:border-brand transition-all"
            onClick={handleRegenerate}
          >
            <iconify-icon icon="ph:arrows-clockwise-bold" />
            <span>重新生成</span>
          </button>
        )}
      </header>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100" ref={sectionsRef}>
        {isAnalyzing && <LoadingSpinner text="AI分析中" />}

        {!isAnalyzing && analysis && (
          <div className="space-y-5">
            {/* 产品名称 */}
            <div className="analysis-item">
              <h3 className="text-xs text-slate-400 font-medium mb-2 flex items-center">
                <iconify-icon class="mr-1.5 text-brand" icon="ph:cube-bold" />
                产品名称
              </h3>
              <p className="text-lg font-bold text-slate-800">{analysis.productName}</p>
            </div>

            {/* 风格定位 */}
            <div className="analysis-item">
              <h3 className="text-xs text-slate-400 font-medium mb-2 flex items-center">
                <iconify-icon class="mr-1.5 text-orange-500" icon="ph:palette-bold" />
                风格定位
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.styles.map((style, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-orange-50 text-orange-700 text-sm rounded-full border border-orange-100"
                  >
                    {style}
                  </span>
                ))}
              </div>
            </div>

            {/* 目标人群 */}
            <div className="analysis-item">
              <h3 className="text-xs text-slate-400 font-medium mb-2 flex items-center">
                <iconify-icon class="mr-1.5 text-blue-500" icon="ph:users-bold" />
                目标人群
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.targetAudience.map((aud, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-100"
                  >
                    {aud}
                  </span>
                ))}
              </div>
            </div>

            {/* 产品卖点 */}
            <div className="analysis-item">
              <h3 className="text-xs text-slate-400 font-medium mb-2 flex items-center">
                <iconify-icon class="mr-1.5 text-green-500" icon="ph:sparkle-bold" />
                产品卖点
              </h3>
              <ul className="space-y-2">
                {analysis.sellingPoints.map((point, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-600">
                    <iconify-icon class="text-green-500 mr-2 text-base" icon="ph:check-circle-fill" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {!isAnalyzing && !analysis && (
          <p className="text-center text-sm text-slate-400 py-8">分析中，请稍候…</p>
        )}
      </div>
    </div>
  );
}

export default Step2ProductAnalysis;
