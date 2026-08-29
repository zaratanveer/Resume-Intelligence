'use client';

import Icon from './Icon';

export default function Header({ currentView, onNavigate }) {
  const navItems = [
    { label: 'Workflow', view: 'landing' },
    { label: 'Candidate profile', view: 'profile' },
    { label: 'Compare candidates', view: 'comparison' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
        <button
          type="button"
          className="group flex items-center gap-3 text-left"
          onClick={() => onNavigate('landing')}
          aria-label="Resume Intelligence home"
        >
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-ink text-white shadow-sm transition-transform group-hover:-rotate-3">
            <Icon name="layers" size={19} />
            <span className="absolute -bottom-2 -right-2 h-4 w-4 rounded-full bg-mint/60" />
          </span>
          <span>
            <span className="block text-[15px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Resume Intelligence
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                currentView === item.view
                  ? 'bg-white text-ink shadow-sm ring-1 ring-black/5'
                  : 'text-slate-500 hover:bg-white/70 hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1b3a4b] hover:shadow-md active:translate-y-0"
        >
          <Icon name="upload" size={16} />
          <span className="hidden sm:inline">Upload resumes</span>
          <span className="sm:hidden">Upload</span>
        </button>
      </div>
    </header>
  );
}
