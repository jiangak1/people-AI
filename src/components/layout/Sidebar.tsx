export type PageId = 'ai-creation' | 'human-lib' | 'scene-lib' | 'video-tasks' | 'data-center';

const menuItems: { id: PageId; label: string; icon: string }[] = [
  { id: 'ai-creation', label: 'AI创作', icon: 'ph:magic-wand-bold' },
  { id: 'human-lib', label: '数字人库', icon: 'ph:user-focus-bold' },
  { id: 'scene-lib', label: '场景库', icon: 'ph:image-bold' },
  { id: 'video-tasks', label: '视频任务', icon: 'ph:video-camera-bold' },
  { id: 'data-center', label: '数据中心', icon: 'ph:chart-bar-bold' },
];

interface SidebarProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
}

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  return (
    <aside className="w-[240px] h-full bg-white border-r border-slate-200 flex flex-col flex-shrink-0 z-20">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-50">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-brand-light flex items-center justify-center">
          <iconify-icon class="text-white text-xl" icon="mdi:robot-astronaut" />
        </div>
        <span className="font-bold text-lg tracking-tight text-[#1E293B]">AI Digital Creator</span>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto custom-scrollbar">
        <div className="px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium ${
                activePage === item.id ? 'active-nav' : 'text-slate-600'
              }`}
              onClick={() => onPageChange(item.id)}
            >
              <iconify-icon class="text-xl mr-3" icon={item.icon} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>
      <div className="p-4" />
    </aside>
  );
}

export default Sidebar;
