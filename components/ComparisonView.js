'use client';

import { useMemo, useState } from 'react';
import Icon from './Icon';

export default function ComparisonView({ candidates, onViewProfile, onUpload }) {
  const [search, setSearch] = useState('');
  const [skill, setSkill] = useState('all');
  const [experience, setExperience] = useState('0');
  const [score, setScore] = useState('0');

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const searchMatch = candidate.name.toLowerCase().includes(search.toLowerCase()) || candidate.role.toLowerCase().includes(search.toLowerCase());
      const skillMatch = skill === 'all' || candidate.skills.includes(skill);
      return searchMatch && skillMatch && candidate.experience >= Number(experience) && candidate.score >= Number(score);
    });
  }, [candidates, experience, score, search, skill]);

  const filtersActive = Boolean(search || skill !== 'all' || experience !== '0' || score !== '0');

  const clearFilters = () => {
    setSearch('');
    setSkill('all');
    setExperience('0');
    setScore('0');
  };

  return (
    <main className="screen-enter min-h-[calc(100vh-72px)] bg-canvas">
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-12 lg:px-8 lg:pt-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e8edff] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cobalt">
              <Icon name="users" size={13} />
              Recruiter comparison
            </div>
            <h1 className="text-4xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl">Compare candidates</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-500">Review experience, relevant skills, and overall fit in one consistent view.</p>
          </div>
          <button type="button" onClick={onUpload} className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1b3a4b] hover:shadow-md">
            <Icon name="upload" size={16} />
            Add resumes
          </button>
        </div>

        <section className="mt-10 overflow-hidden rounded-[28px] border border-line bg-white shadow-card">
          <div className="border-b border-line p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
              <label className="block xl:w-[280px]">
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">Search</span>
                <span className="relative block">
                  <Icon name="search" size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search candidates"
                    className="h-11 w-full rounded-xl border border-line bg-[#fafcfb] pl-10 pr-4 text-sm text-ink outline-none transition-all placeholder:text-slate-400 focus:border-cobalt/40 focus:bg-white focus:ring-4 focus:ring-cobalt/10"
                  />
                </span>
              </label>

              <div className="grid flex-1 gap-3 sm:grid-cols-3">
                <FilterSelect label="Skills" value={skill} onChange={setSkill} options={[
                  ['all', 'All skills'], ['React', 'React'], ['TypeScript', 'TypeScript'], ['Node.js', 'Node.js'], ['AWS', 'AWS'],
                ]} />
                <FilterSelect label="Experience" value={experience} onChange={setExperience} options={[
                  ['0', 'Any experience'], ['3', '3+ years'], ['5', '5+ years'], ['7', '7+ years'],
                ]} />
                <FilterSelect label="Match score" value={score} onChange={setScore} options={[
                  ['0', 'Any score'], ['70', '70%+'], ['80', '80%+'], ['90', '90%+'],
                ]} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-line bg-[#fbfcfb] px-5 py-3.5 sm:px-6">
            <p className="text-xs font-medium text-slate-500"><strong className="font-semibold text-ink">{filteredCandidates.length}</strong> {filteredCandidates.length === 1 ? 'candidate' : 'candidates'}</p>
            {filtersActive && (
              <button type="button" onClick={clearFilters} className="flex items-center gap-1.5 text-xs font-semibold text-cobalt transition-colors hover:text-[#164ee0]">
                <Icon name="refresh" size={14} />
                Clear filters
              </button>
            )}
          </div>

          <div className="comparison-scroll overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <Th>Candidate</Th>
                  <Th>Experience</Th>
                  <Th>Relevant skills</Th>
                  <Th>Skills match</Th>
                  <Th>Score</Th>
                  <Th><span className="sr-only">Action</span></Th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate) => (
                  <tr key={candidate.id} className="group border-b border-line last:border-0 transition-colors hover:bg-[#fafcfb]">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <span className={`grid h-10 w-10 flex-none place-items-center rounded-xl bg-gradient-to-br ${candidate.avatar} text-xs font-bold text-white shadow-sm`}>{candidate.initials}</span>
                        <div>
                          <p className="text-sm font-semibold text-ink">{candidate.name}</p>
                          <p className="mt-0.5 text-[11px] text-slate-400">{candidate.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-semibold text-ink">{candidate.experience} years</p>
                      <p className="mt-0.5 text-[10px] text-slate-400">Total experience</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex max-w-[240px] flex-wrap gap-1.5">
                        {candidate.skills.slice(0, 3).map((item) => <span key={item} className="rounded-lg bg-canvas px-2 py-1 text-[10px] font-semibold text-slate-600 ring-1 ring-line">{item}</span>)}
                        {candidate.skills.length > 3 && <span className="rounded-lg bg-white px-2 py-1 text-[10px] font-semibold text-slate-400 ring-1 ring-line">+{candidate.skills.length - 3}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-5"><MatchBadge match={candidate.match} /></td>
                    <td className="px-6 py-5"><ScoreBar score={candidate.score} /></td>
                    <td className="px-6 py-5 text-right">
                      <button type="button" onClick={() => onViewProfile(candidate.id)} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition-all hover:border-cobalt/25 hover:text-cobalt hover:shadow-md">
                        View profile
                        <Icon name="arrowRight" size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCandidates.length === 0 && (
              <div className="grid min-h-[280px] place-items-center px-5 text-center">
                <div>
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-canvas text-slate-400 ring-1 ring-line"><Icon name="search" size={21} /></span>
                  <h3 className="mt-4 text-base font-semibold text-ink">No candidates match these filters</h3>
                  <p className="mt-1 text-xs text-slate-400">Try changing a filter or clearing them to see everyone.</p>
                  <button type="button" onClick={clearFilters} className="mt-4 text-xs font-semibold text-cobalt">Clear all filters</button>
                </div>
              </div>
            )}
          </div>
        </section>

        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white/60 px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p className="flex items-start gap-2"><Icon name="info" size={16} className="mt-0.5 flex-none text-slate-400" />Match score summarizes alignment with the selected role criteria.</p>
          <p className="font-medium text-slate-400">Demo data · Review before making hiring decisions</p>
        </div>
      </div>
    </main>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{label}</span>
      <span className="relative block">
        <select value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full appearance-none rounded-xl border border-line bg-[#fafcfb] pl-3.5 pr-9 text-sm font-medium text-slate-600 outline-none transition-all focus:border-cobalt/40 focus:bg-white focus:ring-4 focus:ring-cobalt/10">
          {options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}
        </select>
        <Icon name="chevronDown" size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
      </span>
    </label>
  );
}

function Th({ children }) {
  return <th className="bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">{children}</th>;
}

function MatchBadge({ match }) {
  const styles = {
    Strong: 'bg-[#e6f7ee] text-[#137a59] ring-[#caecd9]',
    Good: 'bg-[#edf1ff] text-[#3f5fb7] ring-[#dce4ff]',
    Medium: 'bg-[#fff4df] text-[#a86b18] ring-[#f1e2c4]',
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold ring-1 ${styles[match]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{match}</span>;
}

function ScoreBar({ score }) {
  return (
    <div className="w-[92px]">
      <div className="flex items-end justify-between"><span className="text-sm font-semibold text-ink">{score}%</span></div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-cobalt" style={{ width: `${score}%` }} /></div>
    </div>
  );
}
