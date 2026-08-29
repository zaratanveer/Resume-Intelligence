import Icon from './Icon';

const workflow = [
  {
    number: '01',
    title: 'Upload any resume',
    copy: 'Bring PDF and DOCX files together, even when every layout looks different.',
    icon: 'upload',
  },
  {
    number: '02',
    title: 'Review clear profiles',
    copy: 'Important experience, skills, and qualifications appear in the same structure.',
    icon: 'list',
  },
  {
    number: '03',
    title: 'Compare consistently',
    copy: 'Scan the same fields across candidates and find stronger matches faster.',
    icon: 'users',
  },
];

const problems = [
  ['Different resume formats', 'Important details appear in different places and layouts.'],
  ['Manual resume screening', 'Recruiters find the same information over and over.'],
  ['Easy-to-miss details', 'Relevant experience can disappear inside dense documents.'],
  ['Slow comparisons', 'Inconsistent resumes make side-by-side review difficult.'],
];

const benefits = [
  ['Structured candidate information', 'Key details appear in a clear, repeatable profile.'],
  ['Faster screening', 'Recruiters can find relevant information at a glance.'],
  ['More consistent evaluation', 'Every candidate is reviewed using the same core fields.'],
];

export default function LandingView({ onUpload, onViewProfile, onCompare }) {
  return (
    <div className="screen-enter overflow-hidden">
      <section className="hero-grid relative border-b border-line/70">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="relative mx-auto grid min-h-[690px] max-w-[1200px] items-center gap-14 px-5 py-20 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:py-24">
          <div className="relative z-10 max-w-[650px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/75 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.17em] text-slate-600 shadow-sm backdrop-blur">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-cobalt text-white">
                <Icon name="spark" size={12} />
              </span>
              Resume document intelligence
            </div>

            <h1 className="max-w-[640px] text-[clamp(3.2rem,7vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-ink">
              Resume Intelligence Workflow
            </h1>
            <p className="mt-7 max-w-[600px] text-xl font-medium leading-relaxed tracking-[-0.02em] text-slate-700 sm:text-2xl">
              Convert unstructured resumes into structured candidate profiles automatically.
            </p>
            <p className="mt-4 max-w-[560px] text-base leading-7 text-slate-500 sm:text-[17px]">
              Extract candidate information from different resume formats and make screening faster and more consistent.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onUpload}
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-cobalt px-6 text-[15px] font-semibold text-white shadow-[0_14px_30px_rgba(37,95,244,.25)] transition-all hover:-translate-y-0.5 hover:bg-[#164ee0] hover:shadow-[0_18px_36px_rgba(37,95,244,.3)]"
              >
                Upload resumes
                <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={onViewProfile}
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-ink/10 bg-white/70 px-6 text-[15px] font-semibold text-ink shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                <Icon name="eye" size={18} />
                View sample profile
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5"><Icon name="check" size={15} className="text-[#15946d]" /> PDF and DOCX</span>
              <span className="flex items-center gap-1.5"><Icon name="check" size={15} className="text-[#15946d]" /> No account needed</span>
              <span className="flex items-center gap-1.5"><Icon name="check" size={15} className="text-[#15946d]" /> Interactive demo</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
            <div className="absolute -left-7 top-14 hidden w-44 rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-card backdrop-blur sm:block animate-float">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff0ec] text-[#e46d4f]"><Icon name="file" size={18} /></span>
                <span>
                  <span className="block text-xs font-semibold text-ink">Resume.pdf</span>
                  <span className="text-[10px] text-slate-400">Unstructured file</span>
                </span>
              </div>
            </div>

            <div className="relative rounded-[30px] border border-white/70 bg-[#e5ebe8]/80 p-3 shadow-soft backdrop-blur-sm sm:p-4">
              <div className="overflow-hidden rounded-[22px] border border-black/5 bg-white">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff7c70]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f1c359]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#55c996]" />
                  </div>
                  <span className="rounded-full bg-[#edf8f3] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#137a59]">
                    Profile ready
                  </span>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br from-[#285FEE] to-[#7897ff] text-sm font-bold text-white shadow-sm">BO</span>
                      <div>
                        <p className="font-semibold tracking-[-0.02em] text-ink">Brian Okafor</p>
                        <p className="mt-0.5 text-xs text-slate-500">Senior Software Engineer</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-semibold tracking-[-0.04em] text-ink">94<span className="text-sm text-slate-400">%</span></p>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Match</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    <MockField label="Experience" value="7 years" icon="clock" />
                    <MockField label="Location" value="Lagos, NG" icon="location" />
                  </div>

                  <div className="mt-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Skills found</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['React', 'TypeScript', 'Node.js', 'AWS'].map((skill) => (
                        <span key={skill} className="rounded-lg border border-[#dfe6ff] bg-[#f4f6ff] px-2.5 py-1.5 text-[11px] font-semibold text-[#3457bd]">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl bg-[#f7f9f8] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Employment history</p>
                      <span className="text-[10px] font-semibold text-[#15946d]">2 roles found</span>
                    </div>
                    <div className="space-y-3">
                      <MockRole company="Microsoft" role="Senior Software Engineer" />
                      <MockRole company="TechFlow" role="Software Engineer" muted />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-3 w-[190px] rounded-2xl border border-white/80 bg-ink p-4 text-white shadow-card sm:right-[-18px]">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                <Icon name="spark" size={13} className="text-mint" />
                Ready to review
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full rounded-full bg-mint" />
              </div>
              <p className="mt-2 text-xs font-medium">15 fields organized</p>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">From document to decision-ready</p>
            <h2 className="section-title mt-4">A clearer view of every candidate</h2>
            <p className="section-copy mx-auto mt-5 max-w-xl">Keep the resume. Remove the hunting. The workflow brings the details recruiters need into one consistent view.</p>
          </div>
          <div className="relative mt-14 grid gap-5 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-9 hidden border-t border-dashed border-slate-200 md:block" />
            {workflow.map((item) => (
              <div key={item.number} className="relative rounded-[24px] border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-slate-300 hover:shadow-card sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-canvas text-ink ring-1 ring-line"><Icon name={item.icon} size={21} /></span>
                  <span className="text-xs font-bold tracking-[0.16em] text-slate-300">{item.number}</span>
                </div>
                <h3 className="mt-7 text-lg font-semibold tracking-[-0.025em] text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="border-y border-line bg-[#f2f5f1] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Why this helps recruiters</p>
              <h2 className="section-title mt-4">Spend less time interpreting resumes.</h2>
              <p className="section-copy mt-5">Turn inconsistent documents into information your team can scan and compare more easily.</p>
              <button type="button" onClick={onCompare} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cobalt">
                See candidate comparison
                <Icon name="arrowRight" size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[26px] border border-[#efdeda] bg-[#fffaf8] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#ffede8] text-[#c65d45]"><Icon name="file" size={18} /></span>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a95a48]">What slows teams down</p>
                </div>
                <div className="mt-6 space-y-5">
                  {problems.map(([title, copy]) => (
                    <div key={title} className="border-b border-[#f1e4e0] pb-5 last:border-0 last:pb-0">
                      <h3 className="text-sm font-semibold text-ink">{title}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{copy}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[26px] border border-[#d5e9df] bg-[#f7fcf9] p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e4f7ed] text-[#167856]"><Icon name="spark" size={18} /></span>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#167856]">What becomes easier</p>
                </div>
                <div className="mt-6 space-y-5">
                  {benefits.map(([title, copy]) => (
                    <div key={title} className="flex gap-3 border-b border-[#dfede6] pb-5 last:border-0 last:pb-0">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[#c8f3df] text-[#116c4d]"><Icon name="check" size={12} strokeWidth={2.4} /></span>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">{title}</h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{copy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-2xl">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-mint ring-1 ring-white/10"><Icon name="layers" size={22} /></span>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">See what structured resume review could look like.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/60">Try the complete workflow with any PDF or DOCX file. No account or setup required for this demo.</p>
          <button type="button" onClick={onUpload} className="group mx-auto mt-8 inline-flex h-12 items-center gap-2.5 rounded-2xl bg-mint px-6 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-[#d6f8e8]">
            Upload a sample resume
            <Icon name="arrowRight" size={17} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

function MockField({ label, value, icon }) {
  return (
    <div className="rounded-xl border border-line p-3">
      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400"><Icon name={icon} size={12} />{label}</div>
      <p className="mt-1.5 text-xs font-semibold text-ink">{value}</p>
    </div>
  );
}

function MockRole({ company, role, muted = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`grid h-7 w-7 flex-none place-items-center rounded-lg text-[9px] font-bold ${muted ? 'bg-white text-slate-400' : 'bg-[#e9eeff] text-cobalt'}`}>{company.charAt(0)}</span>
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-ink">{role}</p>
        <p className="text-[9px] text-slate-400">{company}</p>
      </div>
    </div>
  );
}
