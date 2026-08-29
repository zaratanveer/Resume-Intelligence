'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { extractionSteps } from '../lib/demoData';

export default function ProcessingView({ fileName, onComplete }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const delays = [650, 760, 720, 780, 820];
    let timeout;

    if (activeStep < extractionSteps.length) {
      timeout = setTimeout(() => setActiveStep((step) => step + 1), delays[activeStep] || 700);
    } else {
      timeout = setTimeout(onComplete, 700);
    }

    return () => clearTimeout(timeout);
  }, [activeStep, onComplete]);

  const progress = [12, 31, 52, 73, 91, 100][activeStep];

  return (
    <main className="screen-enter min-h-[calc(100vh-72px)] bg-canvas">
      <div className="mx-auto max-w-[1040px] px-5 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e8edff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cobalt">
            <span className="processing-dot h-1.5 w-1.5 rounded-full bg-cobalt" />
            Step 2 of 3 · Processing
          </span>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-ink sm:text-5xl">Creating candidate profile</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-500">We’re organizing the resume into information recruiters can review quickly.</p>
        </div>

        <div className="grid overflow-hidden rounded-[30px] border border-line bg-white shadow-soft lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative min-h-[440px] overflow-hidden bg-[#e9eeeb] p-7 sm:p-10">
            <div className="document-dots absolute inset-0 opacity-60" />
            <div className="relative mx-auto h-[410px] max-w-[300px] overflow-hidden rounded-[8px] bg-white p-7 shadow-[0_20px_50px_rgba(19,42,56,.16)]">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <span className="h-12 w-12 rounded-full bg-gradient-to-br from-[#d7defc] to-[#edf0ff]" />
                <div className="flex-1">
                  <div className="h-2.5 w-3/4 rounded-full bg-slate-700/80" />
                  <div className="mt-2 h-1.5 w-1/2 rounded-full bg-slate-200" />
                </div>
              </div>
              <FakeSection widths={['w-1/4', 'w-full', 'w-5/6', 'w-3/4']} />
              <FakeSection widths={['w-1/3', 'w-full', 'w-full', 'w-4/6']} />
              <FakeSection widths={['w-1/4', 'w-5/6', 'w-3/4']} />
              <div className="resume-scan absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-cobalt/15 to-transparent">
                <div className="absolute inset-x-0 top-1/2 h-px bg-cobalt/70 shadow-[0_0_12px_rgba(37,95,244,.8)]" />
              </div>
            </div>
            <div className="absolute bottom-6 left-1/2 flex max-w-[85%] -translate-x-1/2 items-center gap-2 rounded-xl border border-white bg-white/90 px-3.5 py-2.5 shadow-card backdrop-blur">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-lg bg-[#fff0ec] text-[#d96349]"><Icon name="file" size={14} /></span>
              <span className="min-w-0 truncate text-[11px] font-semibold text-ink">{fileName}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <div className="mb-8">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Profile progress</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{activeStep === extractionSteps.length ? 'Candidate profile ready' : extractionSteps[activeStep]}</p>
                </div>
                <span className="text-2xl font-semibold tracking-[-0.04em] text-ink">{progress}<span className="text-sm text-slate-400">%</span></span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-cobalt transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="space-y-2">
              {extractionSteps.map((step, index) => {
                const complete = index < activeStep;
                const active = index === activeStep;
                return (
                  <div key={step} className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 transition-all duration-300 ${active ? 'border-cobalt/20 bg-[#f4f6ff]' : complete ? 'border-transparent bg-[#f5faf7]' : 'border-transparent bg-transparent'}`}>
                    <span className={`relative grid h-7 w-7 flex-none place-items-center rounded-full transition-colors ${complete ? 'bg-[#c8f3df] text-[#116c4d]' : active ? 'bg-cobalt text-white' : 'bg-slate-100 text-slate-300'}`}>
                      {complete ? <Icon name="check" size={14} strokeWidth={2.5} /> : active ? <span className="spinner h-3 w-3 rounded-full border-2 border-white/40 border-t-white" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                    </span>
                    <span className={`text-sm font-medium ${complete || active ? 'text-ink' : 'text-slate-400'}`}>{step}</span>
                    {complete && <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-[#19805e]">Done</span>}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-2.5 border-t border-line pt-6 text-xs text-slate-400">
              <Icon name="shield" size={16} className="text-[#19805e]" />
              Your demo file stays in this browser session.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function FakeSection({ widths }) {
  return (
    <div className="mt-6">
      {widths.map((width, index) => (
        <div key={`${width}-${index}`} className={`${width} ${index === 0 ? 'mb-3 h-2 bg-cobalt/35' : 'mb-2 h-1.5 bg-slate-100'} rounded-full`} />
      ))}
    </div>
  );
}
