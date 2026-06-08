import { useCallback, useRef, type ChangeEvent, type DragEvent } from 'react';

interface FileUploadProps {
  onFilesAdded: (urls: { id: string; previewUrl: string; name: string }[]) => void;
  accept?: string;
  multiple?: boolean;
}

let idCounter = 0;

export function FileUpload({ onFilesAdded, accept = 'image/*', multiple = true }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleFiles = useCallback(
    async (files: FileList) => {
      const results = await Promise.all(
        Array.from(files).map(async (f) => ({
          id: `${++idCounter}-${Date.now()}`,
          previewUrl: await toBase64(f),
          name: f.name,
        })),
      );
      onFilesAdded(results);
    },
    [onFilesAdded],
  );

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) handleFiles(e.target.files);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="aspect-square rounded-lg border-2 border-dashed border-slate-200 flex flex-col items-center justify-center hover:border-brand hover:bg-brand-50 transition-colors cursor-pointer group"
      onClick={() => inputRef.current?.click()}
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      <iconify-icon class="text-slate-400 group-hover:text-brand mb-1" icon="ph:plus-bold" />
      <span className="text-[10px] text-slate-400 group-hover:text-brand">上传</span>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple}
        onChange={onChange}
      />
    </div>
  );
}

export default FileUpload;
