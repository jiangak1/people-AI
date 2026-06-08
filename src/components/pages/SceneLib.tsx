import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { sceneData } from '../../data/scenes';

export function SceneLib() {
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

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">场景库</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" ref={gridRef}>
        {sceneData.map((scene) => (
          <div
            key={scene.id}
            className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div className={`aspect-video ${scene.gradient} flex items-center justify-center overflow-hidden`}>
              {scene.imageUrl ? (
                <img src={scene.imageUrl} alt={scene.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full" />
              )}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-sm text-slate-800">{scene.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">虚拟场景</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
