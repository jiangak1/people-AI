import type { ReactNode } from 'react';
import { Sidebar, type PageId } from './Sidebar';

interface AppLayoutProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  children: ReactNode;
}

export function AppLayout({ activePage, onPageChange, children }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-full">
      <Sidebar activePage={activePage} onPageChange={onPageChange} />
      <main className="flex-1 h-full overflow-y-auto bg-[#F8FAFC]">{children}</main>
    </div>
  );
}

export default AppLayout;
