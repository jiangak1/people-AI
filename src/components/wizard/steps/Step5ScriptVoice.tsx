import { useWizardStore } from '../../../store/wizardStore';
import { useAutoTrigger } from '../../../hooks/useAutoTrigger';
import { generateScriptAgent } from '../../../agents/generateScriptAgent';
import { voiceOptions } from '../../../data/voices';
import { LoadingSpinner } from '../../shared/LoadingSpinner';

export function Step5ScriptVoice() {
  const analysis = useWizardStore((s) => s.productAnalysis);
  const avatar = useWizardStore((s) => s.avatar);
  const scene = useWizardStore((s) => s.scene);
  const script = useWizardStore((s) => s.script);
  const voice = useWizardStore((s) => s.voice);
  const isGeneratingScript = useWizardStore((s) => s.isGeneratingScript);
  const scriptComplete = useWizardStore((s) => s.scriptComplete);
  const setScript = useWizardStore((s) => s.setScript);
  const setVoice = useWizardStore((s) => s.setVoice);
  const setIsGeneratingScript = useWizardStore((s) => s.setIsGeneratingScript);

  useAutoTrigger(scriptComplete, isGeneratingScript, async () => {
    if (!analysis || !avatar || !scene) return;
    setIsGeneratingScript(true);
    const result = await generateScriptAgent.execute({ analysis, avatar, scene });
    setScript(result);
  });

  const handleManualGenerate = async () => {
    if (!analysis || !avatar || !scene) return;
    setIsGeneratingScript(true);
    const result = await generateScriptAgent.execute({ analysis, avatar, scene });
    setScript(result);
  };

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">AI 脚本与语音</h1>
        <p className="text-sm text-slate-500 mt-1">配置数字人的语音和带货文案</p>
      </header>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-5">
        {/* Voice Selector */}
        <div>
          <label className="text-xs text-slate-400 block mb-2">音色选择</label>
          <div className="relative">
            <select
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-brand appearance-none"
              value={voice.voiceId}
              onChange={(e) => setVoice({ ...voice, voiceId: e.target.value as typeof voice.voiceId })}
            >
              {voiceOptions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <iconify-icon class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" icon="ph:caret-down-bold" />
          </div>
        </div>

        {/* Speed Slider */}
        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>语速调节</span>
            <span>{voice.speed.toFixed(1)}x</span>
          </div>
          <input
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand"
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={voice.speed}
            onChange={(e) => setVoice({ ...voice, speed: parseFloat(e.target.value) })}
          />
        </div>

        {/* Script */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-slate-400 block">带货文案</label>
            <button
              className="px-4 py-1.5 text-xs font-bold text-white rounded-lg bg-gradient-to-r from-brand to-brand-dark hover:opacity-90 transition-all shadow-sm"
              onClick={handleManualGenerate}
              disabled={isGeneratingScript}
            >
              一键生成
            </button>
          </div>
          {isGeneratingScript ? (
            <LoadingSpinner text="AI生成文案中" />
          ) : (
            <textarea
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm h-40 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-brand resize-none"
              placeholder={scriptComplete ? '' : '请输入带货文案，或点击"一键生成"由AI自动生成...'}
              value={script}
              onChange={(e) => setScript(e.target.value)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Step5ScriptVoice;
