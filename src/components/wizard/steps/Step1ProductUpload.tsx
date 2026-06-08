import { useWizardStore } from '../../../store/wizardStore';
import { FileUpload } from '../../shared/FileUpload';

export function Step1ProductUpload() {
  const assets = useWizardStore((s) => s.productAssets);
  const setProductAssets = useWizardStore((s) => s.setProductAssets);

  const handleFilesAdded = (newAssets: { id: string; previewUrl: string; name: string }[]) => {
    setProductAssets([...assets, ...newAssets]);
  };

  const removeAsset = (id: string) => {
    setProductAssets(assets.filter((a) => a.id !== id));
  };

  const colors = ['bg-blue-50 border-blue-100', 'bg-orange-50 border-orange-100', 'bg-slate-50 border-slate-100', 'bg-purple-50 border-purple-100'];

  return (
    <div className="w-full">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">商品上传</h1>
        <p className="text-sm text-slate-500 mt-1">上传商品图片，支持 JPG/PNG/WEBP，最多 10 张</p>
      </header>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          {assets.map((asset, i) => (
            <div
              key={asset.id}
              className={`aspect-square rounded-lg ${colors[i % colors.length]} border flex items-center justify-center relative group overflow-hidden`}
            >
              <img
                src={asset.previewUrl}
                alt={asset.name}
                className="w-full h-full object-cover rounded-lg"
              />
              <button
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer pointer-events-none group-hover:pointer-events-auto"
                onClick={() => removeAsset(asset.id)}
              >
                <iconify-icon class="text-white text-2xl" icon="ph:trash" />
              </button>
            </div>
          ))}
          {assets.length < 10 && <FileUpload onFilesAdded={handleFilesAdded} />}
        </div>
        {assets.length === 0 && (
          <p className="text-center text-sm text-slate-400 mt-4">点击 + 按钮上传商品图片，或直接将图片拖拽到此处</p>
        )}
        {assets.length > 0 && (
          <p className="text-xs text-slate-400 mt-4">已上传 {assets.length} 张（点击图片可删除）</p>
        )}
      </div>
    </div>
  );
}

export default Step1ProductUpload;
