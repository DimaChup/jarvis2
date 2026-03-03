import {
  Map,
  BarChart3,
  FileCheck,
  Brain,
  Layers,
  Gamepad2,
  Swords,
  ChevronRight,
} from 'lucide-react';

const mainNav = [
  { id: 'overview', label: 'Overview', icon: Map },
  { id: 'marking', label: 'Marking Guide', icon: BarChart3 },
  { id: 'submissions', label: 'Submissions', icon: FileCheck },
];

const taskNav = [
  { id: 'supervised', label: 'Supervised', icon: Brain, dot: 'bg-blue-400' },
  { id: 'unsupervised', label: 'Unsupervised', icon: Layers, dot: 'bg-violet-400' },
  { id: 'reinforcement', label: 'Reinforcement', icon: Gamepad2, dot: 'bg-emerald-400' },
];

function NavItem({ item, isActive, onClick }) {
  const Icon = item.icon;
  return (
    <button
      onClick={() => onClick(item.id)}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
        transition-all duration-150 group relative
        ${isActive
          ? 'bg-slate-800 text-white'
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
        }
      `}
    >
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-400 rounded-r" />
      )}
      <Icon className="w-[18px] h-[18px] flex-shrink-0" />
      <span className="flex-1 text-left">{item.label}</span>
      {item.dot && (
        <span className={`w-2 h-2 rounded-full ${item.dot} opacity-60`} />
      )}
      {isActive && (
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
      )}
    </button>
  );
}

function Sidebar({ activePage, onNavigate }) {
  const completedTasks = 0;
  const totalTasks = 3;

  return (
    <aside className="w-60 bg-slate-900 flex flex-col border-r border-slate-800 flex-shrink-0">
      {/* Logo */}
      <div className="p-5 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <Swords className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold text-sm tracking-tight">HeroBot</h1>
            <p className="text-slate-500 text-[11px] leading-tight">MazeDungeon CW</p>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="px-3 space-y-0.5">
        {mainNav.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activePage === item.id}
            onClick={onNavigate}
          />
        ))}
      </nav>

      {/* Tasks Section */}
      <div className="px-3 mt-6">
        <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-widest mb-2">
          Tasks
        </p>
        <div className="space-y-0.5">
          {taskNav.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              isActive={activePage === item.id}
              onClick={onNavigate}
            />
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Progress */}
      <div className="p-4 mx-3 mb-3 rounded-lg bg-slate-800/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium text-slate-400">Progress</span>
          <span className="text-[11px] font-bold text-slate-300">{completedTasks}/{totalTasks}</span>
        </div>
        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full transition-all duration-700"
            style={{ width: `${(completedTasks / totalTasks) * 100}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-500 mt-1.5">
          {completedTasks === 0 ? 'Ready to begin' : `${completedTasks} task${completedTasks > 1 ? 's' : ''} complete`}
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
