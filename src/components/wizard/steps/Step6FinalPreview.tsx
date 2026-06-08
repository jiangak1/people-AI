import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useWizardStore } from '../../../store/wizardStore';
import { voiceOptions } from '../../../data/voices';

function voiceLabel(id: string) {
  return voiceOptions.find((v) => v.id === id)?.label || id;
}

export function Step6FinalPreview() {
  const assets = useWizardStore((s) => s.productAssets);
  const analysis = useWizardStore((s) => s.productAnalysis);
  const avatar = useWizardStore((s) => s.avatar);
  const angleIndex = useWizardStore((s) => s.avatarAngleIndex);
  const scene = useWizardStore((s) => s.scene);
  const script = useWizardStore((s) => s.script);
  const voice = useWizardStore((s) => s.voice);
  const panelsRef = useRef<HTMLDivElement>(null);

  const activeAngle = avatar?.angles[angleIndex];

  useEffect(() => {
    if (panelsRef.current) {
      gsap.from(panelsRef.current.children, {
        autoAlpha: 0,
        y: 16,
        duration: 0.35,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }
  }, []);

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">最终预览</h1>
        <p className="text-sm text-slate-500 mt-1">确认所有设置无误后，进入下一步生成视频</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" ref={panelsRef}>
        {/* Products */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:package-bold" />
            商品素材 ({assets.length}张)
          </h4>
          <div className="flex gap-2 overflow-x-auto">
            {assets.map((a) => (
              <img key={a.id} src={a.previewUrl} alt={a.name} className="w-20 h-20 object-cover rounded-lg border border-slate-200" />
            ))}
          </div>
        </div>

        {/* Analysis - product name + styles */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:sparkle-bold" />
            AI 分析
          </h4>
          {analysis && (
            <div className="space-y-2">
              <p className="text-base font-bold text-slate-800">{analysis.productName}</p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.styles.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs rounded-full border border-orange-100">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Avatar - use real photo */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:user-circle-gear-bold" />
            数字人
          </h4>
          {avatar && activeAngle && (
            <div className="flex items-center space-x-4">
              <div className="w-24 h-32 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                {activeAngle.imageUrl ? (
                  <img src={activeAngle.imageUrl} alt={activeAngle.label} className="w-full h-full object-cover" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${activeAngle.gradient} flex items-center justify-center`}>
                    <div dangerouslySetInnerHTML={{ __html: activeAngle.svg.replace(/w-32 h-48/g, 'w-16 h-24') }} />
                  </div>
                )}
              </div>
              <div>
                <p className="font-bold text-slate-800">{avatar.name}</p>
                <p className="text-xs text-slate-400">{activeAngle.label}视角</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {avatar.tags.map((t) => (
                    <span key={t} className="px-1.5 py-0.5 bg-purple-50 text-[10px] rounded border border-purple-100 text-brand font-medium">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scene - use real image */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:mountains-bold" />
            场景 & 语音
          </h4>
          {scene && (
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-24 h-14 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                {scene.imageUrl ? (
                  <img src={scene.imageUrl} alt={scene.name} className="w-full h-full object-cover" />
                ) : (
                  <div className={`w-full h-full ${scene.gradient}`} />
                )}
              </div>
              <span className="text-sm font-medium text-slate-700">{scene.name}</span>
            </div>
          )}
          <div className="text-xs text-slate-500 space-y-0.5">
            <p>音色: {voiceLabel(voice.voiceId)}</p>
            <p>语速: {voice.speed.toFixed(1)}x</p>
          </div>
        </div>

        {/* Video Preview - no overlay darkness */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200 md:col-span-2">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:monitor-play-bold" />
            视频预览
          </h4>
          <div className="rounded-xl overflow-hidden relative group max-w-lg mx-auto border border-slate-200">
            {scene?.imageUrl ? (
              <img alt="预览背景" className="w-full object-cover" src={scene.imageUrl} />
            ) : (
              <div className="aspect-video bg-slate-200 flex items-center justify-center text-slate-400 text-sm">暂无背景图</div>
            )}
            <button className="absolute inset-0 m-auto w-14 h-14 bg-white shadow-lg rounded-full flex items-center justify-center text-brand hover:scale-110 transition-transform">
              <iconify-icon class="text-2xl ml-1" icon="ph:play-fill" />
            </button>
          </div>
        </div>

        {/* Script Preview */}
        <div className="bg-white rounded-2xl p-5 shadow border border-slate-200 md:col-span-2">
          <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center">
            <iconify-icon class="mr-2 text-brand" icon="ph:microphone-stage-bold" />
            带货文案
          </h4>
          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {script || '暂无文案'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Step6FinalPreview;
