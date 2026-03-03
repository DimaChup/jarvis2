import { useState, useEffect } from 'react';
import {
  Swords,
  Target,
  Cpu,
  Hash,
  Award,
  FileText,
  FolderArchive,
  Brain,
  Layers,
  Gamepad2,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
  CheckCircle2,
  MessageSquareText,
  Code2,
  PenTool,
  SearchCheck,
} from 'lucide-react';

/* ─── HERO SECTION ─── */
function HeroSection() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 pb-7">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-40 w-56 h-56 bg-violet-500/8 rounded-full blur-3xl" />
      <div className="absolute -top-10 left-1/2 w-40 h-40 bg-amber-500/6 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Swords className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              HeroBot & the MazeDungeon
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              SEMTM0016 &middot; AI for Robotics &middot; Worth <span className="text-amber-400 font-semibold">100%</span> of unit
            </p>
          </div>
        </div>

        <p className="text-slate-300 text-[15px] mt-5 leading-relaxed max-w-2xl">
          Navigate the MazeDungeon as HeroBot. Encounter entities, distinguish friend from foe,
          decide your actions, and reach the exit. Demonstrate mastery across{' '}
          <span className="text-white font-medium">three machine learning approaches</span>,
          each solving a different task.
        </p>
      </div>
    </div>
  );
}

/* ─── QUICK STATS ─── */
const stats = [
  { value: '3', label: 'Tasks', sub: 'One per approach', icon: Target, color: 'text-amber-500', bg: 'bg-amber-50' },
  { value: '3', label: 'Approaches', sub: 'SL \u00b7 UL \u00b7 RL', icon: Cpu, color: 'text-blue-500', bg: 'bg-blue-50' },
  { value: '6', label: 'Algorithms', sub: '2 per approach', icon: Hash, color: 'text-violet-500', bg: 'bg-violet-50' },
  { value: '100%', label: 'Unit Weight', sub: 'Single assessment', icon: Award, color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

function QuickStats() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200/80 p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center`}>
                <Icon className={`w-[18px] h-[18px] ${s.color}`} />
              </div>
              <div>
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            </div>
            <p className="font-semibold text-slate-800 text-sm mt-3">{s.label}</p>
            <p className="text-slate-400 text-xs mt-0.5">{s.sub}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ─── MARK DISTRIBUTION ─── */
const criteria = [
  { name: 'Design Choices', weight: 25, color: 'bg-violet-500', text: 'text-violet-600', light: 'bg-violet-50', desc: 'Critical thinking, justified decisions, hyperparameter tuning with evidence' },
  { name: 'Evaluation & Reflection', weight: 25, color: 'bg-emerald-500', text: 'text-emerald-600', light: 'bg-emerald-50', desc: 'Metrics, algorithm comparison, baselines, limitations, future work' },
  { name: 'Task & Algorithm Choice', weight: 20, color: 'bg-amber-500', text: 'text-amber-600', light: 'bg-amber-50', desc: '3 relevant tasks, suitable algorithms, justified selection' },
  { name: 'Implementation', weight: 20, color: 'bg-blue-500', text: 'text-blue-600', light: 'bg-blue-50', desc: 'Correct working code, well-documented, reproducible' },
  { name: 'Report Presentation', weight: 10, color: 'bg-slate-400', text: 'text-slate-500', light: 'bg-slate-50', desc: 'Structure, clarity, captioned figures, clean grammar' },
];

const maxWeight = 25;

function MarkDistribution() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">How You're Scored</h2>
          <p className="text-sm text-slate-400 mt-0.5">5 criteria, weighted by importance</p>
        </div>
      </div>

      {/* Insight callout */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200/60 rounded-lg px-4 py-3 mb-6">
        <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-amber-800">
          <span className="font-semibold">50% of marks</span> come from justification &amp; critical thinking
          (Design Choices 25% + Evaluation 25%). Code implementation is only 20%.
        </p>
      </div>

      {/* Stacked summary bar */}
      <div className="flex h-3 rounded-full overflow-hidden mb-6 shadow-inner bg-slate-100">
        {criteria.map((c) => (
          <div
            key={c.name}
            className={`${c.color} transition-all duration-1000 ease-out`}
            style={{ width: animated ? `${c.weight}%` : '0%' }}
            title={`${c.name}: ${c.weight}%`}
          />
        ))}
      </div>

      {/* Individual bars */}
      <div className="space-y-4">
        {criteria.map((c) => (
          <div key={c.name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-medium text-sm text-slate-700">{c.name}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${c.light} ${c.text}`}>
                {c.weight}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${c.color} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: animated ? `${(c.weight / maxWeight) * 100}%` : '0%' }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-1">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── DELIVERABLES ─── */
function Deliverables() {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">What to Submit</h2>
      <p className="text-sm text-slate-400 mb-4">Two items uploaded to Blackboard</p>

      <div className="grid grid-cols-2 gap-4">
        {/* PDF */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Report PDF</p>
              <p className="text-xs text-slate-400">Single .pdf file</p>
            </div>
          </div>
          <ul className="space-y-2">
            {[
              'Self-contained — all findings explained',
              'Commented code inline',
              'Tables, figures (captioned & labelled)',
              'Computer output included',
              'Results must be reproducible',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ZIP */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <FolderArchive className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">ZIP Archive</p>
              <p className="text-xs text-slate-400">Single .zip file</p>
            </div>
          </div>
          <ul className="space-y-2">
            {[
              'All .ipynb notebook files',
              'All .py source files',
              'Modified RL environment (if adapted)',
              'Any other supporting materials',
              'Everything needed to reproduce results',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ─── THREE APPROACHES ─── */
const approaches = [
  {
    id: 'supervised',
    label: 'Supervised Learning',
    icon: Brain,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200/60',
    text: 'text-blue-600',
    description: 'Classify or predict using labelled data',
    datasets: ['dungeon_images (5 species labels)', 'dungeon_sensorstats (labelled entities)'],
    example: 'Species classification: KNN vs Decision Trees',
  },
  {
    id: 'unsupervised',
    label: 'Unsupervised Learning',
    icon: Layers,
    color: 'violet',
    gradient: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-200/60',
    text: 'text-violet-600',
    description: 'Discover patterns and groupings without labels',
    datasets: ['dungeon_images (cluster by visual similarity)', 'dungeon_sensorstats (group entities)'],
    example: 'Entity clustering: K-Means vs DBSCAN',
  },
  {
    id: 'reinforcement',
    label: 'Reinforcement Learning',
    icon: Gamepad2,
    color: 'emerald',
    gradient: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200/60',
    text: 'text-emerald-600',
    description: 'Learn optimal behaviour through trial and reward',
    datasets: ['DungeonMazeWorld environment'],
    example: 'Maze navigation: Q-Learning vs SARSA',
  },
];

function ThreeApproaches() {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">The Three Approaches</h2>
      <p className="text-sm text-slate-400 mb-4">Each task uses exactly one — no reuse allowed</p>

      <div className="grid grid-cols-3 gap-4">
        {approaches.map((a) => {
          const Icon = a.icon;
          return (
            <div
              key={a.id}
              className={`bg-white rounded-xl border ${a.border} p-5 hover:shadow-sm transition-shadow relative overflow-hidden`}
            >
              {/* Top accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${a.gradient}`} />

              <div className="flex items-center gap-3 mb-3 mt-1">
                <div className={`w-9 h-9 rounded-lg ${a.bg} flex items-center justify-center`}>
                  <Icon className={`w-[18px] h-[18px] ${a.text}`} />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">{a.label}</h3>
              </div>

              <p className="text-xs text-slate-500 mb-4">{a.description}</p>

              {/* Algorithms badge */}
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${a.bg} mb-4`}>
                <Hash className={`w-3 h-3 ${a.text}`} />
                <span className={`text-[11px] font-semibold ${a.text}`}>2 algorithms required</span>
              </div>

              {/* Datasets */}
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Resources</p>
                {a.datasets.map((d) => (
                  <p key={d} className="text-xs text-slate-500 flex items-start gap-1.5 mb-1">
                    <ChevronRight className="w-3 h-3 text-slate-300 mt-0.5 flex-shrink-0" />
                    <span>{d}</span>
                  </p>
                ))}
              </div>

              {/* Example */}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <p className="text-[10px] text-slate-400 mb-0.5">Example task</p>
                <p className="text-xs text-slate-600 italic">{a.example}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── PER-TASK REPORT STRUCTURE ─── */
const reportSteps = [
  {
    num: 1,
    label: 'Task Description',
    icon: MessageSquareText,
    color: 'bg-amber-500',
    detail: 'What is HeroBot doing? Why this approach? Why these algorithms?',
  },
  {
    num: 2,
    label: 'Implementation',
    icon: Code2,
    color: 'bg-blue-500',
    detail: 'Commented code, preprocessing, env adaptations',
  },
  {
    num: 3,
    label: 'Design Justification',
    icon: PenTool,
    color: 'bg-violet-500',
    detail: 'Evidence for every choice — hyperparams, features, architecture',
  },
  {
    num: 4,
    label: 'Evaluation',
    icon: SearchCheck,
    color: 'bg-emerald-500',
    detail: 'Metrics, comparison, baselines, limitations, future work',
  },
];

function ReportStructure() {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-6">
      <h2 className="text-lg font-bold text-slate-900 mb-1">Per-Task Report Structure</h2>
      <p className="text-sm text-slate-400 mb-5">Repeat this for each of your 3 tasks</p>

      <div className="flex items-start gap-0">
        {reportSteps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.num} className="flex-1 relative">
              {/* Connector line */}
              {i < reportSteps.length - 1 && (
                <div className="absolute top-4 left-[calc(50%+16px)] right-0 h-0.5 bg-slate-200" />
              )}

              <div className="flex flex-col items-center text-center relative z-10">
                <div className={`w-8 h-8 rounded-full ${step.color} flex items-center justify-center mb-2`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-xs font-semibold text-slate-700 mb-1">{step.label}</p>
                <p className="text-[11px] text-slate-400 leading-snug px-2">{step.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── CRITICAL RULES ─── */
const rules = [
  { text: 'Must cover all 3 approaches (supervised, unsupervised, RL) or automatic fail', severity: 'critical' },
  { text: 'Each approach used for exactly one task — no reuse', severity: 'warning' },
  { text: 'All results must be reproducible from submitted code + provided datasets', severity: 'warning' },
  { text: 'Material not in PDF or ZIP receives zero credit', severity: 'warning' },
  { text: 'AI Category 2 — AI tools limited to spelling/grammar checks only', severity: 'critical' },
  { text: 'Individual work — plagiarism checked', severity: 'critical' },
];

function CriticalRules() {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">Critical Rules</h2>
      <p className="text-sm text-slate-400 mb-4">Must-know constraints</p>

      <div className="space-y-2">
        {rules.map((rule) => (
          <div
            key={rule.text}
            className={`flex items-start gap-3 px-4 py-3 rounded-lg border ${
              rule.severity === 'critical'
                ? 'bg-red-50 border-red-200/60'
                : 'bg-amber-50 border-amber-200/60'
            }`}
          >
            <AlertTriangle
              className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                rule.severity === 'critical' ? 'text-red-500' : 'text-amber-500'
              }`}
            />
            <p className={`text-sm ${
              rule.severity === 'critical' ? 'text-red-800' : 'text-amber-800'
            }`}>
              {rule.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN OVERVIEW ─── */
function Overview() {
  return (
    <div className="max-w-5xl mx-auto px-8 py-8 space-y-8">
      <HeroSection />
      <QuickStats />
      <MarkDistribution />
      <Deliverables />
      <ThreeApproaches />
      <ReportStructure />
      <CriticalRules />

      {/* Footer */}
      <p className="text-center text-xs text-slate-300 pb-4">
        Extracted from SEMTM0016 Assignment Brief
      </p>
    </div>
  );
}

export default Overview;
