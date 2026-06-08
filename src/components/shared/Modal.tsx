interface ModalProps {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
}

export function Modal({ open, title, description, onClose }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl scale-100">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-500">
            <iconify-icon class="text-3xl" icon="ph:crown-bold" />
          </div>
          <button className="text-slate-400 hover:text-slate-600" onClick={onClose}>
            <iconify-icon class="text-xl" icon="ph:x-bold" />
          </button>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{title}</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">{description}</p>
        <button
          className="w-full py-4 bg-[#1E293B] text-white font-bold rounded-xl hover:bg-black transition-colors"
          onClick={onClose}
        >
          我知道了
        </button>
      </div>
    </div>
  );
}

export default Modal;
