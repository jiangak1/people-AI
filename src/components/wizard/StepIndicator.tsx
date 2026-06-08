import { useWizardStore } from '../../store/wizardStore';
import type { StepIndex } from '../../types';

const steps = [
  { label: '商品', icon: 'ph:package-bold' },
  { label: 'AI分析', icon: 'ph:sparkle-bold' },
  { label: '数字人', icon: 'ph:user-circle-gear-bold' },
  { label: '场景', icon: 'ph:mountains-bold' },
  { label: '文案', icon: 'ph:microphone-stage-bold' },
  { label: '预览', icon: 'ph:monitor-play-bold' },
  { label: '生成', icon: 'ph:rocket-launch-bold' },
];

export function StepIndicator() {
  const currentStep = useWizardStore((s) => s.currentStep);
  const completedSteps = useWizardStore((s) => s.completedSteps);
  const jumpStep = useWizardStore((s) => s.jumpStep);

  return (
    <div className="sticky top-0 z-10 bg-white border-b border-slate-100 px-6 py-4">
      {/* Desktop: horizontal */}
      <div className="hidden md:flex items-center justify-center space-x-0 max-w-4xl mx-auto">
        {steps.map((step, i) => {
          const isCompleted = completedSteps.includes(i as StepIndex);
          const isCurrent = currentStep === i;
          const isClickable = completedSteps.includes(i as StepIndex);

          return (
            <div key={i} className="flex items-center">
              <button
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-full transition-all ${
                  isClickable ? 'cursor-pointer' : 'cursor-default'
                }`}
                onClick={() => isClickable && jumpStep(i as StepIndex)}
                disabled={!isClickable}
              >
                <span
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-brand text-white'
                      : isCurrent
                        ? 'bg-brand text-white ring-4 ring-brand-100'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <iconify-icon class="text-sm" icon="ph:check-bold" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span
                  className={`text-xs font-medium hidden lg:inline ${
                    isCurrent ? 'text-brand' : isCompleted ? 'text-slate-700' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div className={`w-6 lg:w-10 h-0.5 -mx-1 ${i < currentStep ? 'bg-brand' : 'bg-slate-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: compact scrollable */}
      <div className="flex md:hidden items-center space-x-1 overflow-x-auto no-scrollbar">
        {steps.map((step, i) => {
          const isCompleted = completedSteps.includes(i as StepIndex);
          const isCurrent = currentStep === i;
          const isClickable = completedSteps.includes(i as StepIndex);

          return (
            <button
              key={i}
              className={`flex-shrink-0 flex items-center space-x-1 px-2 py-1 rounded-full text-xs transition-all ${
                isClickable ? 'cursor-pointer' : 'cursor-default'
              } ${isCurrent ? 'bg-brand-50 text-brand font-medium' : ''}`}
              onClick={() => isClickable && jumpStep(i as StepIndex)}
              disabled={!isClickable}
            >
              <span
                className={`flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${
                  isCompleted
                    ? 'bg-brand text-white'
                    : isCurrent
                      ? 'bg-brand text-white'
                      : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isCompleted ? <iconify-icon class="text-[10px]" icon="ph:check-bold" /> : i + 1}
              </span>
              {isCurrent && <span className="whitespace-nowrap">{step.label}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default StepIndicator;
