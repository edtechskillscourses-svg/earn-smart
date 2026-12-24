import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import {
  BEGINNER_GUIDE_STEPS,
  EARNING_METHODS,
  FAQ_ITEMS,
  GUIDE_IMAGE,
  HERO_IMAGE,
  METHOD_CATEGORIES,
  OVERVIEW_METRICS,
  STUDIO_IMAGE,
  type EarningMethod,
  type MethodCategory,
  type StrengthKey,
  type TimeKey,
} from './data/earnSmartData';
import { AdInventoryPanel } from './components/AdInventoryPanel';
import { AdSlot } from './components/AdSlot';
import { EarnSmartImage } from './components/EarnSmartImage';
import { MethodIcon } from './components/MethodIcon';
import { MethodModal } from './components/MethodModal';
import { Navbar } from './components/Navbar';
import { AD_SLOTS } from './config/adConfig';

const CHECKLIST_STORAGE_KEY = 'earn_smart_checklist_v1';

const STRENGTH_OPTIONS: { id: StrengthKey; label: string }[] = [
  { id: 'writing', label: 'Writing & Teaching' },
  { id: 'visual', label: 'Visual & Video' },
  { id: 'technical', label: 'Tech & Workflows' },
];

const TIME_OPTIONS: { id: TimeKey; label: string }[] = [
  { id: 'part_time', label: '5–10 hrs / week' },
  { id: 'steady', label: '10–20 hrs / week' },
  { id: 'full_focus', label: '20+ hrs / week' },
];

function getRecommendedMethod(strength: StrengthKey, time: TimeKey): EarningMethod {
  if (strength === 'technical' && time !== 'part_time') {
    return EARNING_METHODS.find((m) => m.id === 'ai-skills') ?? EARNING_METHODS[0];
  }
  if (strength === 'technical') {
    return EARNING_METHODS.find((m) => m.id === 'freelancing') ?? EARNING_METHODS[0];
  }
  if (strength === 'visual' && time === 'part_time') {
    return EARNING_METHODS.find((m) => m.id === 'digital-products') ?? EARNING_METHODS[3];
  }
  if (strength === 'visual') {
    return EARNING_METHODS.find((m) => m.id === 'youtube') ?? EARNING_METHODS[1];
  }
  if (strength === 'writing' && time === 'part_time') {
    return EARNING_METHODS.find((m) => m.id === 'blogging') ?? EARNING_METHODS[4];
  }
  if (strength === 'writing' && time === 'steady') {
    return EARNING_METHODS.find((m) => m.id === 'affiliate-marketing') ?? EARNING_METHODS[2];
  }
  return EARNING_METHODS.find((m) => m.id === 'freelancing') ?? EARNING_METHODS[0];
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MethodCategory>('all');
  const [activeMethod, setActiveMethod] = useState<EarningMethod | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [strength, setStrength] = useState<StrengthKey>('writing');
  const [weeklyTime, setWeeklyTime] = useState<TimeKey>('part_time');

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Record<string, boolean>;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return {};
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [checkedItems]);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-section');
    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredMethods = useMemo(() => {
    if (selectedCategory === 'all') return EARNING_METHODS;
    return EARNING_METHODS.filter((method) => method.category === selectedCategory);
  }, [selectedCategory]);

  const totalChecklistItems = useMemo(
    () => BEGINNER_GUIDE_STEPS.reduce((sum, step) => sum + step.checklist.length, 0),
    [],
  );

  const completedChecklistItems = useMemo(
    () => Object.values(checkedItems).filter(Boolean).length,
    [checkedItems],
  );

  const progressPercent = Math.round((completedChecklistItems / totalChecklistItems) * 100);
  const recommendedMethod = useMemo(
    () => getRecommendedMethod(strength, weeklyTime),
    [strength, weeklyTime],
  );

  const toggleChecklistItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  return (
    <div id="top" className="min-h-screen bg-[#060812] text-slate-100">
      <Navbar />

      <main>
        {/* 1. Hero Section */}
        <section className="hero-atmosphere relative border-b border-slate-800/70 pt-28 pb-16 lg:pt-36 lg:pb-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="animate-fade-up flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium tracking-wide text-indigo-300">
                  Independent Educational Guide
                  <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                  Zero Hype
                </p>

                <h1 className="mt-4 text-[clamp(2.5rem,4.4vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                  Learn How to{' '}
                  <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                    Earn Online.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Explore six legitimate, skill-based ways to build income on the internet. Every
                  path explains how revenue actually works, which skills matter, and the exact
                  first steps for complete beginners.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#methods"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060812]"
                  >
                    <span>Explore 6 Methods</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#guide"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-300 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-white hover:decoration-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    Read Beginner Guide
                  </a>
                </div>
              </div>

              <div className="animate-fade-up lg:col-span-6" style={{ animationDelay: '90ms' }}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0d1224]">
                  <EarnSmartImage
                    src={HERO_IMAGE}
                    alt="Minimalist dark creator workspace illuminated by subtle blue and violet ambient lighting"
                    fallbackTitle="Earn Smart Workspace"
                    className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060812]/65 via-transparent to-[#060812]/15"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Clean horizontal 4-column overview strip */}
            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-800/80 pt-8 md:grid-cols-4">
              {OVERVIEW_METRICS.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium tracking-wide text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-xl font-bold tracking-tight text-white tabular-nums sm:text-2xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Ad Slot AD-01: Below Hero Overview */}
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <AdSlot slot={AD_SLOTS['AD-01']} />
        </div>

        {/* 2–7. Six Legitimate Earning Methods */}
        <section id="methods" className="section-atmosphere relative py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="reveal-section flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-indigo-300">Six Legitimate Paths</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Real methods built on useful skills
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  Filter by how you prefer to work, compare realistic timelines, and read the full
                  beginner breakdown for any path.
                </p>
              </div>

              {/* Interactive filter control */}
              <div
                role="tablist"
                aria-label="Filter earning methods by category"
                className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-800/90 bg-[#0b0f20] p-1 md:self-auto"
              >
                {METHOD_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 sm:text-[13px] ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ad Slot AD-02: Between methods filter bar and cards */}
            <div className="my-10">
              <AdSlot slot={AD_SLOTS['AD-02']} />
            </div>

            {selectedCategory === 'all' ? (
              <div className="space-y-10">
                {[
                  {
                    methods: EARNING_METHODS.slice(0, 2),
                    ads: [AD_SLOTS['AD-03'], AD_SLOTS['AD-04']],
                  },
                  {
                    methods: EARNING_METHODS.slice(2, 4),
                    ads: [AD_SLOTS['AD-05'], AD_SLOTS['AD-06']],
                  },
                  {
                    methods: EARNING_METHODS.slice(4, 6),
                    ads: [AD_SLOTS['AD-07'], AD_SLOTS['AD-08']],
                  },
                ].map((group, groupIndex) => (
                  <div key={groupIndex} className="space-y-10">
                    <div className="grid gap-6 md:grid-cols-2">
                      {group.methods.map((method) => (
                        <article
                          key={method.id}
                          id={method.id}
                          className="group flex flex-col rounded-2xl border border-slate-800/90 bg-[#0d1224]/95 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/45 sm:p-7"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-violet-600/25 text-indigo-300 transition-colors duration-200 group-hover:from-blue-600/30 group-hover:to-violet-600/35 group-hover:text-white">
                              <MethodIcon name={method.iconName} className="h-5 w-5" />
                            </div>
                            <span className="text-xs font-semibold text-slate-500 tabular-nums">
                              {method.number}
                            </span>
                          </div>

                          <p className="mt-5 text-xs font-medium tracking-wide text-slate-400">
                            {method.categoryLabel}
                            <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                            <span className="tabular-nums">{method.timeToFirstDollar}</span>
                          </p>

                          <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                            {method.title}
                          </h3>

                          <p className="mt-3 text-sm leading-relaxed text-slate-300">
                            {method.summary}
                          </p>

                          <div className="mt-5 border-t border-slate-800/80 pt-4">
                            <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                              Skills Required
                            </h4>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                              {method.skills.join(' · ')}
                            </p>
                          </div>

                          <div className="mt-5 border-t border-slate-800/80 pt-4">
                            <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                              Beginner Steps
                            </h4>
                            <ol className="mt-2 space-y-2">
                              {method.beginnerSteps.map((step, index) => (
                                <li
                                  key={index}
                                  className="flex gap-2.5 text-sm leading-relaxed text-slate-300"
                                >
                                  <span className="shrink-0 font-semibold text-violet-300 tabular-nums">
                                    {index + 1}.
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>

                          <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                            <span className="text-xs font-medium text-slate-400">
                              Cost: <span className="text-slate-200">{method.startupCost}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setActiveMethod(method)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-indigo-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                            >
                              <span>Read full guide</span>
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>

                    {/* Ad Slots AD-03..AD-08 clearly separated below each pair of method cards */}
                    <div className="grid gap-6 md:grid-cols-2">
                      {group.ads.map((adSlot) => (
                        <AdSlot key={adSlot.id} slot={adSlot} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-10">
                <div className="grid gap-6 md:grid-cols-2">
                  {filteredMethods.map((method) => (
                    <article
                      key={method.id}
                      id={method.id}
                      className="group flex flex-col rounded-2xl border border-slate-800/90 bg-[#0d1224]/95 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/45 sm:p-7"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-violet-600/25 text-indigo-300 transition-colors duration-200 group-hover:from-blue-600/30 group-hover:to-violet-600/35 group-hover:text-white">
                          <MethodIcon name={method.iconName} className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-500 tabular-nums">
                          {method.number}
                        </span>
                      </div>

                      <p className="mt-5 text-xs font-medium tracking-wide text-slate-400">
                        {method.categoryLabel}
                        <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                        <span className="tabular-nums">{method.timeToFirstDollar}</span>
                      </p>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                        {method.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {method.summary}
                      </p>

                      <div className="mt-5 border-t border-slate-800/80 pt-4">
                        <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                          Skills Required
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {method.skills.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-800/80 pt-4">
                        <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                          Beginner Steps
                        </h4>
                        <ol className="mt-2 space-y-2">
                          {method.beginnerSteps.map((step, index) => (
                            <li
                              key={index}
                              className="flex gap-2.5 text-sm leading-relaxed text-slate-300"
                            >
                              <span className="shrink-0 font-semibold text-violet-300 tabular-nums">
                                {index + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-800/80 pt-5">
                        <span className="text-xs font-medium text-slate-400">
                          Cost: <span className="text-slate-200">{method.startupCost}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveMethod(method)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-indigo-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                          <span>Read full guide</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Keep dedicated method-band ad slots visible & separate when filtering */}
                <div className="grid gap-6 md:grid-cols-2">
                  {[
                    AD_SLOTS['AD-03'],
                    AD_SLOTS['AD-04'],
                    AD_SLOTS['AD-05'],
                    AD_SLOTS['AD-06'],
                    AD_SLOTS['AD-07'],
                    AD_SLOTS['AD-08'],
                  ].map((adSlot) => (
                    <AdSlot key={adSlot.id} slot={adSlot} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Ad Slot AD-09: Above Quick Path Selector */}
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <AdSlot slot={AD_SLOTS['AD-09']} />
        </div>

        {/* Interactive Starting Path Finder */}
        <section className="border-y border-slate-800/70 bg-[#080c19] py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="reveal-section grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="relative h-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0d1224]">
                  <EarnSmartImage
                    src={STUDIO_IMAGE}
                    alt="Dark modern workstation with curved display and indigo acoustic wall lighting"
                    fallbackTitle="Digital Skills Studio"
                    className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060812]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-medium text-indigo-300">Quick Path Selector</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Not sure where to start?
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">
                  Choose the work style you enjoy most and how much weekly time you can protect to
                  highlight one practical starting recommendation.
                </p>

                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-slate-400">
                      Natural Strength
                    </p>
                    <div className="mt-2.5 flex flex-col gap-2">
                      {STRENGTH_OPTIONS.map((option) => {
                        const active = strength === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setStrength(option.id)}
                            className={`flex min-h-[44px] items-center justify-between rounded-lg border px-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                              active
                                ? 'border-indigo-400/70 bg-gradient-to-r from-blue-600/20 to-violet-600/20 text-white'
                                : 'border-slate-800 bg-[#0d1224] text-slate-300 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            <span>{option.label}</span>
                            {active && <Check className="h-4 w-4 text-indigo-300" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wide text-slate-400">
                      Available Weekly Time
                    </p>
                    <div className="mt-2.5 flex flex-col gap-2">
                      {TIME_OPTIONS.map((option) => {
                        const active = weeklyTime === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setWeeklyTime(option.id)}
                            className={`flex min-h-[44px] items-center justify-between rounded-lg border px-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                              active
                                ? 'border-indigo-400/70 bg-gradient-to-r from-blue-600/20 to-violet-600/20 text-white'
                                : 'border-slate-800 bg-[#0d1224] text-slate-300 hover:border-slate-700 hover:text-white'
                            }`}
                          >
                            <span>{option.label}</span>
                            {active && <Check className="h-4 w-4 text-indigo-300" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Suggested Starting Path
                      <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                      Typical first dollar: <span className="tabular-nums">{recommendedMethod.timeToFirstDollar}</span>
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      {recommendedMethod.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveMethod(recommendedMethod)}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <span>Open Guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Ad Slots AD-10 & AD-11: Balanced pair below Quick Path Selector */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <AdSlot slot={AD_SLOTS['AD-10']} />
              <AdSlot slot={AD_SLOTS['AD-11']} />
            </div>
          </div>
        </section>

        {/* Ad Slot AD-12: Above Beginner Guide */}
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <AdSlot slot={AD_SLOTS['AD-12']} />
        </div>

        {/* 8. Step-by-step Beginner Guide */}
        <section id="guide" className="py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="reveal-section grid items-end gap-8 border-b border-slate-800/80 pb-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-indigo-300">Step-by-Step Beginner Guide</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  From zero experience to your first paid result
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  Follow these six chronological phases at your own pace. Check off actions as you
                  complete them—your progress stays privately saved inside this browser.
                </p>

                <div className="mt-6 max-w-md">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                    <span className="tabular-nums">
                      {completedChecklistItems} of {totalChecklistItems} actions completed ({progressPercent}%)
                    </span>
                    {completedChecklistItems > 0 && (
                      <button
                        type="button"
                        onClick={resetChecklist}
                        className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0d1224]">
                  <EarnSmartImage
                    src={GUIDE_IMAGE}
                    alt="Minimalist dark planning desk with open notebook, fountain pen, and tablet in cool twilight light"
                    fallbackTitle="Beginner Roadmap"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {BEGINNER_GUIDE_STEPS.slice(0, 3).map((step) => (
                <div
                  key={step.id}
                  className="flex flex-col border-b border-slate-800/80 pb-8 md:border-b-0 md:pb-0"
                >
                  <p className="text-xs font-semibold tracking-wide text-indigo-300 tabular-nums">
                    Step {step.stepNumber}
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    {step.timeframe}
                  </p>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {step.checklist.map((item) => {
                      const isChecked = Boolean(checkedItems[item.id]);
                      return (
                        <li key={item.id}>
                          <label className="group flex min-h-[40px] cursor-pointer items-start gap-3 text-sm leading-relaxed">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleChecklistItem(item.id)}
                              className="sr-only"
                            />
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                isChecked
                                  ? 'border-indigo-400 bg-gradient-to-br from-blue-600 to-violet-600 text-white'
                                  : 'border-slate-600 bg-[#0d1224] group-hover:border-indigo-400/70'
                              }`}
                              aria-hidden="true"
                            >
                              {isChecked && <Check className="h-3.5 w-3.5" />}
                            </span>
                            <span
                              className={`transition-colors ${
                                isChecked ? 'text-slate-500 line-through' : 'text-slate-200'
                              }`}
                            >
                              {item.label}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Ad Slot AD-13: Mid-Guide break between Steps 01–03 and 04–06 */}
            <div className="my-12">
              <AdSlot slot={AD_SLOTS['AD-13']} />
            </div>

            <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {BEGINNER_GUIDE_STEPS.slice(3, 6).map((step) => (
                <div
                  key={step.id}
                  className="flex flex-col border-b border-slate-800/80 pb-8 md:border-b-0 md:pb-0"
                >
                  <p className="text-xs font-semibold tracking-wide text-indigo-300 tabular-nums">
                    Step {step.stepNumber}
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    {step.timeframe}
                  </p>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {step.checklist.map((item) => {
                      const isChecked = Boolean(checkedItems[item.id]);
                      return (
                        <li key={item.id}>
                          <label className="group flex min-h-[40px] cursor-pointer items-start gap-3 text-sm leading-relaxed">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleChecklistItem(item.id)}
                              className="sr-only"
                            />
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                isChecked
                                  ? 'border-indigo-400 bg-gradient-to-br from-blue-600 to-violet-600 text-white'
                                  : 'border-slate-600 bg-[#0d1224] group-hover:border-indigo-400/70'
                              }`}
                              aria-hidden="true"
                            >
                              {isChecked && <Check className="h-3.5 w-3.5" />}
                            </span>
                            <span
                              className={`transition-colors ${
                                isChecked ? 'text-slate-500 line-through' : 'text-slate-200'
                              }`}
                            >
                              {item.label}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Ad Slots AD-14 & AD-15: Balanced pair after Beginner Guide */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <AdSlot slot={AD_SLOTS['AD-14']} />
              <AdSlot slot={AD_SLOTS['AD-15']} />
            </div>
          </div>
        </section>

        {/* Ad Slot AD-16: Pre-FAQ Leaderboard */}
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <AdSlot slot={AD_SLOTS['AD-16']} />
        </div>

        {/* 9. FAQ Section */}
        <section id="faq" className="border-t border-slate-800/70 bg-[#080c19] py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="reveal-section max-w-2xl">
              <p className="text-sm font-medium text-indigo-300">Frequently Asked Questions</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Straight answers before you begin
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                Common questions about costs, realistic timelines, equipment, and spotting online
                scams.
              </p>
            </div>

            <div className="mt-10 divide-y divide-slate-800/90 border-y border-slate-800/90">
              {FAQ_ITEMS.slice(0, 3).map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span className="font-display text-base font-semibold text-white sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-indigo-300 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-6 pr-8 text-[15px] leading-relaxed text-slate-300"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Ad Slot AD-17: Clearly buffered break between FAQ items 3 and 4 */}
            <div className="my-10">
              <AdSlot slot={AD_SLOTS['AD-17']} />
            </div>

            <div className="divide-y divide-slate-800/90 border-y border-slate-800/90">
              {FAQ_ITEMS.slice(3).map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span className="font-display text-base font-semibold text-white sm:text-lg">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-indigo-300 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-6 pr-8 text-[15px] leading-relaxed text-slate-300"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Ad Slot AD-18: Below FAQ Section */}
            <div className="mt-12">
              <AdSlot slot={AD_SLOTS['AD-18']} />
            </div>
          </div>
        </section>

        {/* Ad Slot AD-19: Pre-Footer Multiplex Unit */}
        <section aria-label="Sponsored content placement" className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
          <AdSlot slot={AD_SLOTS['AD-19']} />
        </section>
      </main>

      {/* 10. Footer with Disclaimer */}
      <footer id="disclaimer" className="border-t border-slate-800/80 bg-[#050710] py-14">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Ad Slot AD-20: Static Footer Top Banner (non-floating, separate from links) */}
          <div className="mb-12">
            <AdSlot slot={AD_SLOTS['AD-20']} />
          </div>

          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-white"
              >
                Earn Smart
              </a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
                A free, static guide helping beginners understand real skill-based online income
                paths without false promises.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-slate-300">
                Earning Methods
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400">
                {EARNING_METHODS.map((method) => (
                  <li key={method.id}>
                    <a
                      href={`#${method.id}`}
                      onClick={() => setSelectedCategory('all')}
                      className="transition-colors hover:text-white"
                    >
                      {method.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-slate-300">
                Guide Sections
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#methods" className="transition-colors hover:text-white">
                    Compare All 6 Methods
                  </a>
                </li>
                <li>
                  <a href="#guide" className="transition-colors hover:text-white">
                    Step-by-Step Beginner Guide
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    Frequently Asked Questions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <AdInventoryPanel />
          </div>

          <div className="mt-8 border-t border-slate-800/80 pt-8">
            <h3 className="text-xs font-semibold tracking-wide text-slate-300">
              Disclaimer &amp; Advertising Disclosure
            </h3>
            <p className="mt-2 max-w-4xl text-xs leading-relaxed text-slate-400">
              All content on Earn Smart is provided strictly for general educational and
              informational purposes. Nothing on this website constitutes financial, legal, tax, or
              investment advice. Online income depends entirely on individual effort, skill
              development, market demand, and consistency—no specific earnings or timelines are
              guaranteed. Always research platforms independently, follow applicable local tax
              obligations, and stay skeptical of any offer promising fast, effortless, or
              guaranteed returns. This site reserves 20 responsive, Google AdSense-compatible ad
              placements labeled as placeholders during development; no fake impressions, test ads
              presented as real ads, or automatic clicks are generated. When live ads are enabled
              in the future, third-party ad networks may use cookies or standard advertising
              identifiers subject to their privacy policies. This static website does not require
              accounts, databases, or payment processing.
            </p>
            <p className="mt-6 text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Earn Smart. Free static educational resource.
            </p>
          </div>
        </div>
      </footer>

      <MethodModal method={activeMethod} onClose={() => setActiveMethod(null)} />
    </div>
  );
}
