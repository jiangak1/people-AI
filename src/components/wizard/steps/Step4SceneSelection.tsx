import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useWizardStore } from '../../../store/wizardStore';
import { sceneData } from '../../../data/scenes';

export function Step4SceneSelection() {
  const scene = useWizardStore((s) => s.scene);
  const setScene = useWizardStore((s) => s.setScene);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      gsap.from(gridRef.current.children, {
        autoAlpha: 0,
        y: 16,
        duration: 0.3,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }
  }, []);

  const handleSelect = (s: (typeof sceneData)[0], el: HTMLElement) => {
    setScene(s);
    gsap.fromTo(el, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
  };

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">场景选择</h1>
        <p className="text-sm text-slate-500 mt-1">为数字人选择一个直播/展示背景</p>
      </header>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <div className="grid grid-cols-2 gap-4" ref={gridRef}>
          {sceneData.map((s) => (
            <button
              key={s.id}
              className="group cursor-pointer text-center"
              onClick={(e) => handleSelect(s, e.currentTarget)}
            >
              <div
                className={`w-full rounded-xl mb-2 overflow-hidden relative border-2 ${
                  scene?.id === s.id
                    ? 'border-brand'
                    : 'border-transparent hover:border-slate-300'
                }`}
              >
                {s.imageUrl ? (
                  <img src={s.imageUrl} alt={s.name} className="w-full h-40 object-cover" />
                ) : (
                  <div className={`w-full h-40 ${s.gradient}`} />
                )}
                {scene?.id === s.id && (
                  <span className="absolute top-2 right-2 flex items-center justify-center w-6 h-6 bg-brand rounded-full shadow-md">
                    <iconify-icon class="text-white text-xs" icon="ph:check-bold" />
                  </span>
                )}
              </div>
              <p
                className={`text-sm ${
                  scene?.id === s.id ? 'text-brand font-bold' : 'text-slate-500'
                }`}
              >
                {s.name}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Step4SceneSelection;
