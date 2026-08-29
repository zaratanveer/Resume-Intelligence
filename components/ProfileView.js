import Icon from './Icon';

export default function ProfileView({ candidate, fileName, onCompare, onUpload }) {
  return (
    <main className="screen-enter min-h-[calc(100vh-72px)] bg-canvas">
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-10 lg:px-8 lg:pt-14">
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="rounded-full bg-[#e6f7ee] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#137a59]">Step 3 of 3 · Profile ready</span>
              <span className="hidden text-xs font-medium text-slate-400 sm:block">Structured from resume</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">Candidate profile</h1>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button type="button" onClick={onUpload} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ink/10 bg-white px-4 text-sm font-semibold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
              <Icon name="upload" size={16} />
              Upload another
            </button>
            <button type="button" onClick={onCompare} className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#164ee0] hover:shadow-md">
              Compare candidates
              <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <section className="relative overflow-hidden rounded-[30px] bg-ink p-6 text-white shadow-soft sm:p-8 lg:p-10">
          <div className="profile-orb profile-orb-one" />
          <div className="profile-orb profile-orb-two" />
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <span className={`grid h-20 w-20 flex-none place-items-center rounded-[22px] bg-gradient-to-br ${candidate.avatar} text-xl font-bold text-white shadow-lg ring-4 ring-white/10`}>{candidate.initials}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-[38px]">{candidate.name}</h2>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-mint text-ink"><Icon name="check" size={12} strokeWidth={2.6} /></span>
                </div>
                <p className="mt-1.5 text-base text-white/60">{candidate.role}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
                  <span className="flex items-center gap-1.5"><Icon name="location" size={14} className="text-mint" />{candidate.location}</span>
                  <span className="flex items-center gap-1.5"><Icon name="clock" size={14} className="text-mint" />{candidate.experience} years experience</span>
                  <span className="flex items-center gap-1.5"><Icon name="briefcase" size={14} className="text-mint" />{candidate.companies.length} companies</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 pr-5 backdrop-blur-sm">
              <ScoreRing score={candidate.score} />
              <div>
                <p className="text-sm font-semibold">{candidate.match} match</p>
                <p className="mt-1 max-w-[170px] text-[11px] leading-4 text-white/45">Alignment with the selected role criteria</p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.45fr_.75fr]">
          <div className="space-y-6">
            <ProfileSection icon="spark" title="Professional summary" badge="Found in resume">
              <p className="text-[15px] leading-7 text-slate-600">{candidate.summary}</p>
            </ProfileSection>

            <ProfileSection icon="layers" title="Skills" badge={`${candidate.skills.length} skills found`}>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill, index) => (
                  <span key={skill} className={`rounded-xl border px-3 py-2 text-xs font-semibold ${index < 4 ? 'border-[#dce4ff] bg-[#f2f5ff] text-[#3157c5]' : 'border-line bg-canvas text-slate-600'}`}>{skill}</span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-400">
                <span className="h-2 w-2 rounded-full bg-cobalt" />
                Highlighted skills align with the role criteria
              </div>
            </ProfileSection>

            <ProfileSection icon="briefcase" title="Employment history" badge={`${candidate.history.length} roles organized`}>
              <div className="relative space-y-0">
                <div className="absolute bottom-7 left-[17px] top-7 w-px bg-line" />
                {candidate.history.map((role, index) => (
                  <div key={`${role.company}-${role.period}`} className={`relative flex gap-4 ${index !== candidate.history.length - 1 ? 'pb-8' : ''}`}>
                    <span className={`relative z-10 grid h-9 w-9 flex-none place-items-center rounded-xl border text-xs font-bold ${index === 0 ? 'border-[#dce4ff] bg-[#eef2ff] text-cobalt' : 'border-line bg-white text-slate-400'}`}>{role.company.charAt(0)}</span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                        <div>
                          <h4 className="text-sm font-semibold text-ink">{role.role}</h4>
                          <p className="mt-0.5 text-xs font-medium text-slate-500">{role.company}</p>
                        </div>
                        <span className="flex-none rounded-lg bg-canvas px-2.5 py-1.5 text-[10px] font-semibold text-slate-500">{role.period}</span>
                      </div>
                      <p className="mt-3 text-xs leading-5 text-slate-500">{role.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ProfileSection>
          </div>

          <aside className="space-y-6">
            <section className="rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_25px_rgba(19,42,56,.045)]">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">Profile overview</h3>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e6f7ee] text-[#137a59]"><Icon name="check" size={14} strokeWidth={2.5} /></span>
              </div>
              <div className="mt-5 divide-y divide-line">
                <OverviewRow icon="clock" label="Experience" value={`${candidate.experience} years`} />
                <OverviewRow icon="location" label="Location" value={candidate.location} />
                <OverviewRow icon="building" label="Previous companies" value={candidate.companies.join(', ')} />
              </div>
            </section>

            <section className="rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_25px_rgba(19,42,56,.045)]">
              <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">Education & credentials</h3>
              <div className="mt-5 space-y-5">
                <Credential icon="education" label="Education" title={candidate.education} sub={candidate.school} />
                <div className="border-t border-line" />
                <Credential icon="certificate" label="Certification" title={candidate.certification} sub="Credential listed in resume" />
              </div>
            </section>

            <section className="rounded-[24px] border border-line bg-white p-5 shadow-[0_8px_25px_rgba(19,42,56,.045)]">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[#fff0ec] text-[#d96349]"><Icon name="file" size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-ink">{fileName || `${candidate.name.replace(' ', '_')}_Resume.pdf`}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">Source document · PDF</p>
                </div>
                <span className="rounded-lg bg-canvas px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-400">Source</span>
              </div>
            </section>
          </aside>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#d9e2df] bg-[#f1f5f3] px-5 py-4 text-xs leading-5 text-slate-500">
          <Icon name="info" size={17} className="mt-0.5 flex-none text-slate-400" />
          <p><strong className="font-semibold text-ink">Keep a human in the loop.</strong> Review extracted details against the original resume before making a hiring decision.</p>
        </div>
      </div>
    </main>
  );
}

function ProfileSection({ icon, title, badge, children }) {
  return (
    <section className="rounded-[24px] border border-line bg-white p-6 shadow-[0_8px_25px_rgba(19,42,56,.045)] sm:p-7">
      <div className="mb-6 flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-canvas text-ink ring-1 ring-line"><Icon name={icon} size={17} /></span>
          <h3 className="text-base font-semibold tracking-[-0.02em] text-ink">{title}</h3>
        </div>
        <span className="w-fit rounded-full bg-[#edf8f3] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#137a59]">{badge}</span>
      </div>
      {children}
    </section>
  );
}

function ScoreRing({ score }) {
  return (
    <div className="grid h-[70px] w-[70px] flex-none place-items-center rounded-full" style={{ background: `conic-gradient(#c8f3df ${score * 3.6}deg, rgba(255,255,255,.12) 0deg)` }}>
      <div className="grid h-[58px] w-[58px] place-items-center rounded-full bg-[#173241]">
        <span className="text-lg font-semibold tracking-[-0.04em]">{score}<span className="text-[10px] text-white/50">%</span></span>
      </div>
    </div>
  );
}

function OverviewRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
      <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-canvas text-slate-500"><Icon name={icon} size={15} /></span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.11em] text-slate-400">{label}</p>
        <p className="mt-1 text-xs font-semibold leading-5 text-ink">{value}</p>
      </div>
    </div>
  );
}

function Credential({ icon, label, title, sub }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-[#f0f3ff] text-cobalt"><Icon name={icon} size={17} /></span>
      <div>
        <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-slate-400">{label}</p>
        <p className="mt-1 text-xs font-semibold leading-5 text-ink">{title}</p>
        <p className="mt-0.5 text-[10px] leading-4 text-slate-400">{sub}</p>
      </div>
    </div>
  );
}
