import { useWizardStore } from '../../store/wizardStore';
import { useStepAnimation } from '../../hooks/useStepAnimation';
import { StepIndicator } from './StepIndicator';
import { StepNavigation } from './StepNavigation';
import { Step1ProductUpload } from './steps/Step1ProductUpload';
import { Step2ProductAnalysis } from './steps/Step2ProductAnalysis';
import { Step3AvatarSelection } from './steps/Step3AvatarSelection';
import { Step4SceneSelection } from './steps/Step4SceneSelection';
import { Step5ScriptVoice } from './steps/Step5ScriptVoice';
import { Step6FinalPreview } from './steps/Step6FinalPreview';
import { Step7VideoGeneration } from './steps/Step7VideoGeneration';

const stepComponents = [
  Step1ProductUpload,
  Step2ProductAnalysis,
  Step3AvatarSelection,
  Step4SceneSelection,
  Step5ScriptVoice,
  Step6FinalPreview,
  Step7VideoGeneration,
];

export function WizardContainer() {
  const currentStep = useWizardStore((s) => s.currentStep);
  const containerRef = useStepAnimation();

  const StepComponent = stepComponents[currentStep];

  return (
    <div className="flex flex-col h-full">
      <StepIndicator />
      <div className="flex-1 overflow-y-auto px-6 py-6 max-w-[960px] mx-auto w-full" ref={containerRef}>
        <StepComponent key={currentStep} />
        <StepNavigation />
      </div>
    </div>
  );
}

export default WizardContainer;
