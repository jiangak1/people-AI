import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { avatarData } from '../../data/avatars';

export function HumanLib() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      gsap.from(gridRef.current.children, {
        autoAlpha: 0,
        y: 16,
        duration: 0.3,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">数字人库</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6" ref={gridRef}>
        {avatarData.map((avatar) => (
          <div
            key={avatar.id}
            className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer"
          >
            <div
              className={`aspect-[3/4] bg-gradient-to-br ${avatar.defaultGradient} flex items-center justify-center overflow-hidden`}
            >
              {avatar.thumbnailUrl ? (
                <img
                  src={avatar.thumbnailUrl}
                  alt={avatar.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: avatar.angles[0].svg }}
                />
              )}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-sm text-slate-800">{avatar.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{avatar.desc}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {avatar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 bg-purple-50 text-[10px] border border-purple-100 rounded text-brand font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
