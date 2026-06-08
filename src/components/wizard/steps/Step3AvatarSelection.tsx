import { useState, useCallback } from 'react';
import { useWizardStore } from '../../../store/wizardStore';
import { avatarData } from '../../../data/avatars';

export function Step3AvatarSelection() {
  const avatar = useWizardStore((s) => s.avatar);
  const angleIndex = useWizardStore((s) => s.avatarAngleIndex);
  const setAvatar = useWizardStore((s) => s.setAvatar);
  const [thumbOffset, setThumbOffset] = useState(0);

  const currentData = avatar || avatarData[0];
  const currentAngle = currentData.angles[angleIndex];

  const selectAvatar = (index: number) => {
    setAvatar(avatarData[index], 0);
    setThumbOffset(0);
  };

  const selectAngle = (index: number) => {
    setAvatar(currentData, index);
  };

  const slideThumbnails = (dir: 'left' | 'right') => {
    const amount = 80;
    setThumbOffset((prev) => {
      const next = dir === 'right' ? prev - amount : prev + amount;
      const maxSlide = (currentData.angles.length - 2) * 80;
      if (next > 0) return 0;
      if (next < -maxSlide) return -maxSlide;
      return next;
    });
  };

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">选择数字人</h1>
        <p className="text-sm text-slate-500 mt-1">选择主播角色与展示角度</p>
      </header>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        {/* Avatar Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {avatarData.map((a, i) => (
            <button
              key={a.id}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                currentData.id === a.id
                  ? 'bg-brand text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-brand hover:text-brand'
              }`}
              onClick={() => selectAvatar(i)}
            >
              {a.name}
            </button>
          ))}
        </div>

        {/* Main Preview */}
        <div className="flex flex-col items-center mb-6">
          <div
            className={`w-full max-w-[280px] h-[320px] rounded-2xl bg-gradient-to-br ${currentAngle.gradient} flex items-center justify-center overflow-hidden relative`}
          >
            {currentAngle.imageUrl ? (
              <img src={currentAngle.imageUrl} alt={currentAngle.label} className="w-full h-full object-cover" />
            ) : (
              <div dangerouslySetInnerHTML={{ __html: currentAngle.svg }} />
            )}
          </div>
          <h4 className="font-bold text-slate-800 mt-3 text-lg">{currentData.name}</h4>
          <p className="text-sm text-slate-500 mt-0.5">{currentData.desc}</p>
          <div className="flex mt-2 space-x-2">
            {currentData.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-purple-50 text-[10px] border border-purple-100 rounded text-brand font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Angle Thumbnails */}
        <div className="relative flex items-center px-4">
          <button
            className="absolute -left-1 z-10 w-6 h-6 bg-white shadow-md rounded-full flex items-center justify-center text-slate-400 hover:text-brand"
            onClick={() => slideThumbnails('left')}
          >
            <iconify-icon icon="ph:caret-left-bold" />
          </button>
          <div className="flex-1 overflow-hidden mx-1">
            <div
              className="flex space-x-3 transition-transform duration-300"
              style={{ transform: `translateX(${thumbOffset}px)` }}
            >
              {currentData.angles.map((angle, i) => (
                <button
                  key={angle.label}
                  className={`min-w-[64px] w-16 h-20 rounded-xl overflow-hidden flex flex-col items-center justify-center cursor-pointer transition-all ${
                    i === angleIndex
                      ? 'border-2 border-brand opacity-100'
                      : 'border-2 border-transparent opacity-70 hover:opacity-100'
                  } ${angle.imageUrl ? 'bg-slate-100' : `bg-gradient-to-b ${angle.gradient}`}`}
                  onClick={() => selectAngle(i)}
                >
                  {angle.imageUrl ? (
                    <img src={angle.imageUrl} alt={angle.label} className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <div className="w-7 h-9 rounded-full border-2 border-current/30 flex items-center justify-center text-current/50">
                        <svg className="w-5 h-6" viewBox="0 0 24 30" fill="none">
                          <circle cx="12" cy="8" r="5" stroke="currentColor" strokeWidth="1.5" />
                          <path d="M4 28 C4 20, 7 15, 12 15 C17 15, 20 20, 20 28" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <span
                        className="text-[7px] font-medium mt-0.5"
                        style={{ color: i === angleIndex ? '#6C5CE7' : '#94A3B8' }}
                      >
                        {angle.label}
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
          <button
            className="absolute -right-1 z-10 w-6 h-6 bg-white shadow-md rounded-full flex items-center justify-center text-slate-400 hover:text-brand"
            onClick={() => slideThumbnails('right')}
          >
            <iconify-icon icon="ph:caret-right-bold" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Step3AvatarSelection;
