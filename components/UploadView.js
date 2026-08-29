'use client';

import { useRef, useState } from 'react';
import Icon from './Icon';

const sampleFile = {
  name: 'Brian_Okafor_Messy_CV.pdf',
  size: 214800,
  type: 'application/pdf',
};

export default function UploadView({ onBack, onStart }) {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const chooseFile = (file) => {
    if (!file) return;
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!['pdf', 'docx'].includes(extension)) {
      setError('Please choose a PDF or DOCX resume.');
      setSelectedFile(null);
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('This file is over 10 MB. Please choose a smaller resume.');
      setSelectedFile(null);
      return;
    }
    setError('');
    setSelectedFile(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    chooseFile(event.dataTransfer.files?.[0]);
  };

  return (
    <main className="screen-enter min-h-[calc(100vh-72px)] bg-canvas">
      <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-10 lg:px-8 lg:pt-14">
        <button type="button" onClick={onBack} className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-ink">
          <Icon name="arrowLeft" size={17} />
          Back to overview
        </button>

        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <section>
            <div className="mb-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-[#e8edff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cobalt">Step 1 of 3</span>
                <span className="text-xs font-medium text-slate-400">Add a resume</span>
              </div>
              <h1 className="text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">Upload candidate resume</h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-500">Add a PDF or DOCX file to create a clear, consistent candidate profile.</p>
            </div>

            <div className="rounded-[28px] border border-line bg-white p-3 shadow-card sm:p-4">
              <div
                className={`group relative grid min-h-[330px] cursor-pointer place-items-center overflow-hidden rounded-[21px] border-2 border-dashed px-5 py-12 text-center outline-none transition-all focus-visible:ring-4 focus-visible:ring-cobalt/15 ${
                  isDragging
                    ? 'border-cobalt bg-[#f2f5ff]'
                    : selectedFile
                      ? 'border-[#a8dec6] bg-[#f6fcf8]'
                      : 'border-[#ccd6d1] bg-[#fafcfb] hover:border-cobalt/45 hover:bg-[#f7f9ff]'
                }`}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click();
                }}
                onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }}
                onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
                onDragLeave={(event) => {
                  event.preventDefault();
                  if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
                }}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                aria-label="Upload a PDF or DOCX resume"
              >
                <div className="upload-grid absolute inset-0 opacity-40" />
                <input
                  ref={inputRef}
                  className="sr-only"
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(event) => chooseFile(event.target.files?.[0])}
                />

                {!selectedFile ? (
                  <div className="relative z-10">
                    <span className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl shadow-sm ring-1 transition-all ${isDragging ? 'scale-110 bg-cobalt text-white ring-cobalt' : 'bg-white text-cobalt ring-black/5 group-hover:-translate-y-1 group-hover:shadow-md'}`}>
                      <Icon name="upload" size={26} />
                    </span>
                    <h2 className="mt-6 text-xl font-semibold tracking-[-0.025em] text-ink">{isDragging ? 'Drop to add resume' : 'Drop resume here'}</h2>
                    <p className="mt-2 text-sm text-slate-500">or choose a file from your computer</p>
                    <span className="mt-5 inline-flex h-10 items-center rounded-xl border border-ink/10 bg-white px-4 text-sm font-semibold text-ink shadow-sm">Choose file</span>
                    <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">PDF or DOCX · Up to 10 MB</p>
                  </div>
                ) : (
                  <div className="relative z-10 w-full max-w-sm">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#dff6e9] text-[#137a59] ring-1 ring-[#bee8d2]">
                      <Icon name="file" size={26} />
                    </span>
                    <div className="mt-5">
                      <div className="flex items-center justify-center gap-2 text-[#137a59]">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#c8f3df]"><Icon name="check" size={12} strokeWidth={2.5} /></span>
                        <span className="text-xs font-bold uppercase tracking-[0.12em]">Ready to process</span>
                      </div>
                      <h2 className="mt-3 truncate text-lg font-semibold tracking-[-0.02em] text-ink">{selectedFile.name}</h2>
                      <p className="mt-1 text-xs text-slate-400">{formatSize(selectedFile.size)} · {selectedFile.name.toLowerCase().endsWith('.docx') ? 'DOCX document' : 'PDF document'}</p>
                    </div>
                    <div className="mt-6 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={(event) => { event.stopPropagation(); inputRef.current?.click(); }}
                        className="rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-slate-50"
                      >
                        Replace file
                      </button>
                      <button
                        type="button"
                        onClick={(event) => { event.stopPropagation(); setSelectedFile(null); }}
                        className="rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-400 transition-colors hover:bg-white hover:text-[#be5543]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <div className="mx-2 mt-3 flex items-center gap-2 rounded-xl bg-[#fff1ee] px-4 py-3 text-xs font-medium text-[#b75440]" role="alert">
                  <Icon name="info" size={16} />
                  {error}
                </div>
              )}

              <div className="flex flex-col items-center justify-between gap-4 px-2 pb-2 pt-5 sm:flex-row">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Icon name="shield" size={15} className="text-[#19805e]" />
                  Demo only — your file is not uploaded or stored.
                </div>
                <button
                  type="button"
                  disabled={!selectedFile}
                  onClick={() => selectedFile && onStart(selectedFile.name)}
                  className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#164ee0] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto"
                >
                  Create candidate profile
                  <Icon name="arrowRight" size={17} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/Brian_Okafor_Messy_CV.pdf"
                download
                className="flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:border-cobalt/25 hover:text-cobalt hover:shadow-md"
              >
                <Icon name="file" size={15} />
                Download messy sample CV
              </a>
              <button
                type="button"
                onClick={() => { setSelectedFile(sampleFile); setError(''); }}
                className="flex items-center gap-2 px-2 py-2 text-xs font-semibold text-slate-500 transition-colors hover:text-cobalt"
              >
                <Icon name="spark" size={15} />
                Or load the sample automatically
              </button>
            </div>
          </section>

          <aside className="rounded-[28px] bg-ink p-7 text-white shadow-soft lg:mt-[112px] sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-mint ring-1 ring-white/10"><Icon name="list" size={21} /></span>
            <h2 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">One document. One clear profile.</h2>
            <p className="mt-3 text-sm leading-6 text-white/55">The demo organizes the information recruiters typically look for first.</p>
            <div className="mt-7 space-y-1">
              {['Candidate details', 'Professional summary', 'Skills and experience', 'Job history and dates', 'Education and certifications'].map((item, index) => (
                <div key={item} className="flex items-center gap-3 rounded-xl px-2 py-3 text-sm text-white/80">
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-lg bg-white/10 text-[10px] font-bold text-mint">{index + 1}</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <div className="flex gap-3">
                <Icon name="info" size={18} className="mt-0.5 flex-none text-mint" />
                <p className="text-xs leading-5 text-white/55">This is a frontend prototype. The extraction experience is simulated to demonstrate the recruiter workflow.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes)) return 'Demo file';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
