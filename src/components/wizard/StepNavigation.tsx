import { useWizardStore } from '../../store/wizardStore';
import { useToast } from '../shared/Toast';

export function StepNavigation() {
  const currentStep = useWizardStore((s) => s.currentStep);
  const nextStep = useWizardStore((s) => s.nextStep);
  const prevStep = useWizardStore((s) => s.prevStep);
  const { showToast } = useToast();

  const handleNext = () => {
    const ok = nextStep();
    if (!ok) {
      showToast('请先完成当前步骤再继续');
    }
  };

  const isLastStep = currentStep === 6;

  return (
    <div className="flex justify-between items-center pt-8 border-t border-slate-100 mt-8">
      {currentStep > 0 ? (
        <button
          className="px-6 py-2.5 text-sm font-medium text-slate-600 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors flex items-center space-x-2"
          onClick={prevStep}
        >
          <iconify-icon icon="ph:arrow-left-bold" />
          <span>上一步</span>
        </button>
      ) : (
        <div />
      )}
      <button
        className={`px-8 py-3 text-sm font-bold text-white rounded-xl shadow-lg flex items-center space-x-2 transition-all
          ${isLastStep
            ? 'bg-gradient-to-r from-brand to-brand-dark shadow-brand-100 hover:shadow-brand-200 hover:scale-[1.02] active:scale-95'
            : 'bg-brand hover:bg-brand-dark shadow-brand-100 hover:shadow-xl hover:scale-[1.02] active:scale-95'
          }`}
        onClick={handleNext}
      >
        <span>{isLastStep ? '开始生成视频' : '下一步'}</span>
        <iconify-icon icon={isLastStep ? 'ph:magic-wand-fill' : 'ph:arrow-right-bold'} />
      </button>
    </div>
  );
}

export default StepNavigation;
