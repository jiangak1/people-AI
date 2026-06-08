import { useState } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { WizardContainer } from './components/wizard/WizardContainer';
import { ToastProvider } from './components/shared/Toast';
import { HumanLib } from './components/pages/HumanLib';
import { SceneLib } from './components/pages/SceneLib';
import { VideoTasks } from './components/pages/VideoTasks';
import { DataCenter } from './components/pages/DataCenter';
import type { PageId } from './components/layout/Sidebar';

function App() {
  const [activePage, setActivePage] = useState<PageId>('ai-creation');

  return (
    <ToastProvider>
      <AppLayout activePage={activePage} onPageChange={setActivePage}>
        {activePage === 'ai-creation' && <WizardContainer />}
        {activePage === 'human-lib' && <HumanLib />}
        {activePage === 'scene-lib' && <SceneLib />}
        {activePage === 'video-tasks' && <VideoTasks />}
        {activePage === 'data-center' && <DataCenter />}
      </AppLayout>
    </ToastProvider>
  );
}

export default App;
