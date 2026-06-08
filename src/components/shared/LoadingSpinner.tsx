export function LoadingSpinner({ text = 'AI生成中' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-10 h-10 border-4 border-brand-100 border-t-brand rounded-full anim-spin" />
      <span className="mt-4 px-3 py-1 bg-purple-100 text-brand text-xs font-bold rounded-full animate-pulse">
        {text}
      </span>
    </div>
  );
}

export default LoadingSpinner;
