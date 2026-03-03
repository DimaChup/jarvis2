import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';

function App() {
  const [activePage, setActivePage] = useState('overview');

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="flex-1 overflow-y-auto">
        {activePage === 'overview' && <Overview />}

        {activePage !== 'overview' && (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </div>
            <p className="text-lg font-medium text-slate-500">Coming Soon</p>
            <p className="text-sm text-slate-400">This section will be built as we progress</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
