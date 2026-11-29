// ─────────────────────────────────────────────────────────────
// Copy for the mentorship sections (#mentorship → #consult).
// Rules this file follows (same as content.ts):
//  · service facts come from the plan: 2 × 1:1 a month, a weekly plan re-made after
//    every test, doubts answered within 24h, 52+ tests a year, 12 parent reports a year,
//    quarterly video PTM. Change them in one place (`commitments`) if the plan changes.
//  · no live classes, no physical centre, no results, ranks, selections or testimonials.
//  · every person, score and dashboard below is ILLUSTRATIVE and is labelled on the page.
// ─────────────────────────────────────────────────────────────
import { lead, WHATSAPP_URL, inr, pricing, brand } from './content';

export const commitments = {
  sessions: '2 × 1:1 video sessions a month',
  sessionsShort: '2 × 1:1 a month',
  doubts: 'doubts answered within 24h',
  plan: 'a weekly plan, re-made after every test',
  tests: '52+ tests a year',
  reports: '12 parent reports a year',
  ptm: 'a quarterly video PTM',
};

export const illustrative = 'illustrative';

export type Exam = 'jee' | 'neet' | 'olympiad';

/* ───────────────────────── 02 · the mentorship experience ───────────────────────── */
export type WeekBlock = { id: string; t: string; s: 'phy' | 'chem' | 'math' | 'bio' | 'rev' | 'test'; d: number; r: number };
export type Scenario = {
  id: string;
  label: string;
  subject: string;
  chat: { who: 'student' | 'mentor'; t: string; step: number }[];
  chapters: { k: string; v: number; weak?: boolean }[];
  review: string;
  before: WeekBlock[];
  after: WeekBlock[];
  practice: { title: string; meta: string; items: string[] };
  progress: number[]; // accuracy % by week, the last point appears at step 5
  progressNote: string;
};

export const experience = {
  eyebrow: 'the mentorship experience',
  lines: ['More than a teacher.', { serif: 'Someone in your corner.' }] as (string | { serif: string })[],
  lede: 'a mentor isn’t a doubt bot or a timetable. it’s one person who reads your tests, knows your week, and changes the plan when something isn’t working. here is what that looks like when a chapter goes wrong.',
  sample: 'illustrative workspace · sample data',
  steps: [
    { k: 'you flag it', d: 'the student says what is hard, in their own words.' },
    { k: 'your mentor looks closer', d: 'test history, time per question, the error log.' },
    { k: 'the week re-plans', d: 'the hard chapter moves up. something else waits.' },
    { k: 'targeted practice', d: 'a short set aimed at the exact gap, not the whole chapter.' },
    { k: 'progress you can see', d: 'the next test shows whether it worked, and the loop starts again.' },
  ],
  play: 'play',
  pause: 'pause',
  replay: 'replay',
  scenarios: [
    {
      id: 'organic',
      label: 'Organic Chemistry',
      subject: 'chemistry',
      chat: [
        { who: 'student', t: 'organic is killing me. i read the chapter twice and still get the mechanism questions wrong.', step: 0 },
        { who: 'mentor', t: 'let me look at your last 3 tests before we change anything.', step: 1 },
        { who: 'mentor', t: 'it’s not all of organic. it’s GOC: inductive vs resonance. everything after it is leaning on that.', step: 2 },
        { who: 'mentor', t: '12 questions, 40 min, GOC only. send me the ones you get wrong, with your reasoning.', step: 3 },
        { who: 'student', t: '9/12 this time. the resonance ones finally make sense.', step: 4 },
      ],
      chapters: [
        { k: 'GOC', v: 38, weak: true },
        { k: 'Isomerism', v: 61 },
        { k: 'Hydrocarbons', v: 55, weak: true },
        { k: 'Haloalkanes', v: 49 },
        { k: 'Alcohols', v: 66 },
      ],
      review: 'root cause: GOC basics. 7 of 11 wrong answers trace back to it.',
      before: [
        { id: 'a', t: 'Haloalkanes', s: 'chem', d: 0, r: 0 },
        { id: 'b', t: 'Rotation', s: 'phy', d: 1, r: 0 },
        { id: 'c', t: 'Alcohols', s: 'chem', d: 2, r: 0 },
        { id: 'd', t: 'Limits', s: 'math', d: 3, r: 0 },
        { id: 'e', t: 'Ethers', s: 'chem', d: 4, r: 0 },
        { id: 'f', t: 'Revision', s: 'rev', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      after: [
        { id: 'h', t: 'GOC reset', s: 'chem', d: 0, r: 0 },
        { id: 'b', t: 'Rotation', s: 'phy', d: 1, r: 0 },
        { id: 'a', t: 'Haloalkanes', s: 'chem', d: 2, r: 0 },
        { id: 'd', t: 'Limits', s: 'math', d: 3, r: 0 },
        { id: 'c', t: 'Alcohols', s: 'chem', d: 4, r: 0 },
        { id: 'f', t: 'Revision', s: 'rev', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      practice: { title: 'targeted set · GOC', meta: '12 questions · 40 min · from your error log', items: ['inductive vs resonance', 'carbocation stability', 'acidity order'] },
      progress: [44, 41, 46, 43, 58],
      progressNote: 'GOC accuracy, last 5 tests',
    },
    {
      id: 'rotation',
      label: 'Rotational Motion',
      subject: 'physics',
      chat: [
        { who: 'student', t: 'i understand rotation in class, then freeze in the test. every single time.', step: 0 },
        { who: 'mentor', t: 'your concepts are fine. you lose marks on the second step of torque problems. let’s check the timing.', step: 1 },
        { who: 'mentor', t: 'moving rotation to monday and wednesday. thermodynamics can wait one week.', step: 2 },
        { who: 'mentor', t: 'timed set: 10 torque + rolling problems, 2.5 min each. no notes.', step: 3 },
        { who: 'student', t: 'still slow on rolling, but no blank answers this time.', step: 4 },
      ],
      chapters: [
        { k: 'Torque', v: 42, weak: true },
        { k: 'Rolling', v: 36, weak: true },
        { k: 'Moment of inertia', v: 64 },
        { k: 'Angular momentum', v: 58 },
        { k: 'Kinematics', v: 77 },
      ],
      review: 'pattern: right method, runs out of time. avg 4m 10s on torque questions.',
      before: [
        { id: 'a', t: 'Thermo', s: 'phy', d: 0, r: 0 },
        { id: 'b', t: 'Matrices', s: 'math', d: 1, r: 0 },
        { id: 'c', t: 'Thermo II', s: 'phy', d: 2, r: 0 },
        { id: 'd', t: 'p-block', s: 'chem', d: 3, r: 0 },
        { id: 'e', t: 'Rotation', s: 'phy', d: 4, r: 0 },
        { id: 'f', t: 'Revision', s: 'rev', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      after: [
        { id: 'e', t: 'Rotation', s: 'phy', d: 0, r: 0 },
        { id: 'b', t: 'Matrices', s: 'math', d: 1, r: 0 },
        { id: 'h', t: 'Timed set', s: 'phy', d: 2, r: 0 },
        { id: 'd', t: 'p-block', s: 'chem', d: 3, r: 0 },
        { id: 'a', t: 'Thermo', s: 'phy', d: 4, r: 0 },
        { id: 'f', t: 'Revision', s: 'rev', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      practice: { title: 'timed set · rotation', meta: '10 problems · 25 min · 2.5 min each', items: ['torque about a point', 'rolling without slipping', 'energy method first'] },
      progress: [39, 44, 40, 42, 55],
      progressNote: 'rotation accuracy, last 5 tests',
    },
    {
      id: 'physiology',
      label: 'Human Physiology',
      subject: 'biology',
      chat: [
        { who: 'student', t: 'physiology is just too much to remember. i keep mixing up the hormones.', step: 0 },
        { who: 'mentor', t: 'you’re strong on digestion and breathing. it’s endocrine and neural control that slip.', step: 1 },
        { who: 'mentor', t: 'two short endocrine blocks this week, instead of one long one on sunday.', step: 2 },
        { who: 'mentor', t: '30 NCERT-line questions + one diagram from memory. little and often.', step: 3 },
        { who: 'student', t: 'got 26/30. drawing the axis from memory helped a lot.', step: 4 },
      ],
      chapters: [
        { k: 'Endocrine', v: 41, weak: true },
        { k: 'Neural control', v: 47, weak: true },
        { k: 'Digestion', v: 79 },
        { k: 'Breathing', v: 74 },
        { k: 'Excretion', v: 63 },
      ],
      review: 'pattern: recall drops after 4 days. spacing beats one long session.',
      before: [
        { id: 'a', t: 'Genetics', s: 'bio', d: 0, r: 0 },
        { id: 'b', t: 'Optics', s: 'phy', d: 1, r: 0 },
        { id: 'c', t: 'Ecology', s: 'bio', d: 2, r: 0 },
        { id: 'd', t: 'Equilibrium', s: 'chem', d: 3, r: 0 },
        { id: 'e', t: 'Plants', s: 'bio', d: 4, r: 0 },
        { id: 'f', t: 'Endocrine', s: 'bio', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      after: [
        { id: 'h', t: 'Endocrine I', s: 'bio', d: 0, r: 0 },
        { id: 'b', t: 'Optics', s: 'phy', d: 1, r: 0 },
        { id: 'a', t: 'Genetics', s: 'bio', d: 2, r: 0 },
        { id: 'f', t: 'Endocrine II', s: 'bio', d: 3, r: 0 },
        { id: 'd', t: 'Equilibrium', s: 'chem', d: 4, r: 0 },
        { id: 'c', t: 'Revision', s: 'rev', d: 5, r: 0 },
        { id: 'g', t: 'Mock', s: 'test', d: 6, r: 0 },
      ],
      practice: { title: 'recall set · endocrine', meta: '30 NCERT-line questions · 1 diagram', items: ['hormone → gland → action', 'feedback loops', 'draw the HPA axis'] },
      progress: [52, 49, 55, 50, 68],
      progressNote: 'endocrine accuracy, last 5 tests',
    },
  ] as Scenario[],
  means: [
    { k: 'a dedicated personal mentor', d: 'the same person all year, who knows your name, school timings and weak chapters.', pane: 'chat' },
    { k: 'one-to-one guidance', d: `${commitments.sessionsShort}, plus messages in between when something comes up.`, pane: 'chat' },
    { k: 'academic planning', d: commitments.plan + '.', pane: 'plan' },
    { k: 'backlog management', d: 'old chapters fitted into the week in small pieces, not saved for “someday”.', pane: 'plan' },
    { k: 'doubt-solving guidance', d: `${commitments.doubts}, and help learning how to get unstuck.`, pane: 'chat' },
    { k: 'exam preparation strategy', d: 'which chapters first, how to attempt a paper, what to skip.', pane: 'practice' },
    { k: 'progress monitoring', d: 'every test read for patterns, not just the total.', pane: 'progress' },
    { k: 'consistency and accountability', d: 'someone who notices a quiet week, and asks why, kindly.', pane: 'progress' },
  ],
};

/* ───────────────────────── 03 · meet your mentors ───────────────────────── */
export type MentorTag = 'jee' | 'neet' | 'olympiad' | 'physics' | 'chemistry' | 'maths' | 'biology' | 'strategy';
export type Mentor = {
  id: string;
  name: string;
  initials: string;
  tone: string;
  glyph: 'pendulum' | 'ring' | 'integral' | 'helix' | 'compass';
  tags: MentorTag[];
  subject: string;
  background: string;
  years: string;
  focus: string;
  philosophy: string;
  how: string[];
  firstWeeks: string;
};

export const mentors = {
  eyebrow: 'meet your mentors',
  lines: ['Good guidance', { serif: 'starts with good people.' }] as (string | { serif: string })[],
  lede: 'mentors are chosen for how well they explain, how carefully they listen and how steadily they show up. drag to meet the kind of people who will be in your corner.',
  disclaimer:
    'illustrative profiles. these show the kind of mentor and the detail we will share. verified mentor profiles with names, qualifications and experience are published only after checks.',
  filters: [
    { id: 'all', label: 'all mentors' },
    { id: 'jee', label: 'JEE' },
    { id: 'neet', label: 'NEET' },
    { id: 'olympiad', label: 'Olympiad' },
    { id: 'physics', label: 'Physics' },
    { id: 'chemistry', label: 'Chemistry' },
    { id: 'maths', label: 'Mathematics' },
    { id: 'biology', label: 'Biology' },
    { id: 'strategy', label: 'Academic strategy' },
  ] as { id: 'all' | MentorTag; label: string }[],
  open: 'view profile',
  close: 'close profile',
  consult: 'book a consultation',
  consultNote: 'you’re matched with a mentor after a free consultation, based on your exam, stage and what you need.',
  drag: 'drag',
  people: [
    {
      id: 'm1', name: 'Mentor A', initials: 'A', tone: '#ff6b1a', glyph: 'pendulum',
      tags: ['jee', 'physics', 'strategy'], subject: 'Physics · JEE',
      background: 'engineering graduate', years: 'illustrative: 6 years mentoring',
      focus: 'mechanics, rotation, exam temperament',
      philosophy: 'If you can explain it to me in plain words, the formula will follow.',
      how: ['starts every 1:1 with your last test, not the syllabus', 'teaches you to attempt a paper in rounds', 'one hard chapter at a time, never three'],
      firstWeeks: 'week 1: map every physics chapter as green, amber or red. week 2: the first red chapter, slowly.',
    },
    {
      id: 'm2', name: 'Mentor B', initials: 'B', tone: '#8b5cf6', glyph: 'helix',
      tags: ['neet', 'biology'], subject: 'Biology · NEET',
      background: 'medical graduate', years: 'illustrative: 5 years mentoring',
      focus: 'NCERT line-by-line, diagrams, recall',
      philosophy: 'Biology isn’t memorised once. It’s revisited until it stays.',
      how: ['short, spaced revision blocks instead of long weekends', 'a diagram from memory every week', 'reads your mistakes by NCERT page'],
      firstWeeks: 'week 1: find the chapters you have read but can’t recall. week 2: a spacing plan that fits school.',
    },
    {
      id: 'm3', name: 'Mentor C', initials: 'C', tone: '#12a150', glyph: 'ring',
      tags: ['jee', 'neet', 'chemistry'], subject: 'Chemistry · JEE + NEET',
      background: 'postgraduate in chemistry', years: 'illustrative: 7 years mentoring',
      focus: 'organic mechanisms, physical numericals',
      philosophy: 'Organic stops being memory work once the first chapter makes sense.',
      how: ['traces wrong answers back to the root concept', 'keeps an error log with you, not for you', 'balances physical, organic and inorganic every week'],
      firstWeeks: 'week 1: find the root gaps behind your organic mistakes. week 2: rebuild GOC before anything new.',
    },
    {
      id: 'm4', name: 'Mentor D', initials: 'D', tone: '#ff4f9a', glyph: 'integral',
      tags: ['jee', 'olympiad', 'maths'], subject: 'Mathematics · JEE + Olympiad',
      background: 'mathematics graduate', years: 'illustrative: 8 years mentoring',
      focus: 'calculus, problem-solving, proof-writing',
      philosophy: 'Speed comes from understanding, not from rushing.',
      how: ['one problem solved three ways before moving on', 'olympiad students write full proofs, every week', 'a mixed set daily to keep old chapters warm'],
      firstWeeks: 'week 1: a mixed diagnostic set and a talk about how you approach a problem. week 2: your first targeted set.',
    },
    {
      id: 'm5', name: 'Mentor E', initials: 'E', tone: '#7b5cff', glyph: 'compass',
      tags: ['jee', 'neet', 'strategy'], subject: 'Academic strategy · droppers',
      background: 'education and counselling background', years: 'illustrative: 9 years mentoring',
      focus: 'droppers, backlog recovery, planning',
      philosophy: 'A bad year is data, not destiny. We plan from where you actually are.',
      how: ['rebuilds the year around the chapters that matter most', 'protects sleep and one free evening a week', 'talks to parents with the student in the room'],
      firstWeeks: 'week 1: an honest look at last year without blame. week 2: a realistic 10-month plan.',
    },
    {
      id: 'm6', name: 'Mentor F', initials: 'F', tone: '#ff3b30', glyph: 'pendulum',
      tags: ['neet', 'physics'], subject: 'Physics · NEET',
      background: 'science graduate', years: 'illustrative: 4 years mentoring',
      focus: 'physics for biology students, numericals without fear',
      philosophy: 'NEET physics is a skill. Skills are trained, not feared.',
      how: ['formula sheets you build yourself', '20 numericals a day, 1 minute each', 'turns the scariest chapter into the first one'],
      firstWeeks: 'week 1: find which chapters you skip in tests. week 2: start the easiest of them.',
    },
    {
      id: 'm7', name: 'Mentor G', initials: 'G', tone: '#12a150', glyph: 'ring',
      tags: ['olympiad', 'chemistry'], subject: 'Chemistry · Olympiad',
      background: 'postgraduate in chemistry', years: 'illustrative: 6 years mentoring',
      focus: 'NSEC → INChO, reasoning beyond the textbook',
      philosophy: 'Curiosity first. The medal, if it comes, is a side effect.',
      how: ['stage-wise roadmap from NSEC to camp', 'one beyond-syllabus problem a week', 'keeps school and olympiad in balance'],
      firstWeeks: 'week 1: past NSEC paper, untimed, then a long talk. week 2: a stage-wise plan.',
    },
    {
      id: 'm8', name: 'Mentor H', initials: 'H', tone: '#ff6b1a', glyph: 'compass',
      tags: ['olympiad', 'strategy', 'maths'], subject: 'Foundation · class 8–10',
      background: 'mathematics and science educator', years: 'illustrative: 10 years mentoring',
      focus: 'foundation years, study habits, NSEJS · IOQM',
      philosophy: 'At 13, the best preparation is a habit you enjoy.',
      how: ['no rush, no rank talk', 'builds a 45-minute daily habit first', 'parents get a calm monthly summary'],
      firstWeeks: 'week 1: find what they love and what they avoid. week 2: a gentle daily routine.',
    },
  ] as Mentor[],
};

/* ───────────────────────── 04 · academic coaching ───────────────────────── */
export const coaching = {
  eyebrow: 'the academic ecosystem',
  lines: ['Everything coaching teaches.', { serif: 'Everything mentorship adds.' }] as (string | { serif: string })[],
  lede: `${brand.name} works alongside your school or coaching. we don’t run classrooms or live lectures. we give you the material, the practice, the tests and a mentor who connects them into one plan.`,
  cycleTitle: 'one continuous loop',
  cycleSub: 'tap a stage. the loop never ends at the test.',
  cycle: [
    { k: 'learn', d: 'concepts, from your class and our material', items: ['conceptual learning support', 'structured study material', 'subject-wise preparation'] },
    { k: 'practise', d: 'daily, little and often', items: ['daily practice problems (DPPs)', 'previous-year questions, 20 years', 'chapter-wise sets'] },
    { k: 'test', d: 'real pattern, real timing', items: ['weekly chapter tests', 'monthly full mocks', 'All-India Test Series'] },
    { k: 'analyse', d: 'why marks were lost, not just how many', items: ['performance analytics', 'chapter heatmaps', 'time per question + silly-mistake tracker'] },
    { k: 'mentor feedback', d: 'the plan changes because of what the test showed', items: ['revision planning', 'backlog recovery', 'personalised exam strategy'] },
  ],
  compareTitle: 'three ways to prepare',
  compareSub: 'typical experiences. every school, institute and student is different.',
  modes: [
    { id: 'coaching', label: 'coaching alone' },
    { id: 'self', label: 'self-study alone' },
    { id: 'guided', label: `${brand.name} guided` },
  ] as const,
  // [coaching alone, self-study alone, guided]  ·  values: yes · some · no · with
  rows: [
    { k: 'concepts taught in a classroom', v: ['yes', 'no', 'with'] },
    { k: 'structured study material', v: ['yes', 'some', 'yes'] },
    { k: 'daily practice + PYQs', v: ['yes', 'some', 'yes'] },
    { k: 'regular mock tests', v: ['yes', 'some', 'yes'] },
    { k: 'why you lost marks, explained', v: ['some', 'no', 'yes'] },
    { k: 'a plan built around your week', v: ['no', 'some', 'yes'] },
    { k: 'someone who notices you falling behind', v: ['some', 'no', 'yes'] },
    { k: 'a backlog recovery plan', v: ['no', 'no', 'yes'] },
    { k: 'parents kept informed', v: ['some', 'no', 'yes'] },
  ] as { k: string; v: ('yes' | 'some' | 'no' | 'with')[] }[],
  legend: { yes: 'built in', some: 'sometimes', no: 'usually missing', with: 'alongside yours' },
  summary: {
    coaching: 'great teaching, fixed pace. in a big batch, it’s easy for one student’s gaps to go unnoticed.',
    self: 'full control, no direction. you plan, test and judge yourself, and nobody notices a quiet week.',
    guided: 'your classes stay. the mentor adds the plan, the analysis and the follow-up that make them add up.',
  },
};

/* ───────────────────────── 06 · programs ───────────────────────── */
export type Stage = { id: string; label: string; objective: string; mentor: string; roadmap: { k: string; d: string }[]; dash: { hours: number; coverage: number; tests: number; focus: string } };
export type Program = {
  id: Exam;
  anchor: string;
  label: string;
  accent: string;
  title: string;
  exams: string;
  subjects: { k: string; w: number }[];
  practice: string;
  testing: string;
  parents: string;
  stages: Stage[];
};

export const programs = {
  eyebrow: 'personalised programs',
  lines: ['Three exams.', { serif: 'One way of preparing: yours.' }] as (string | { serif: string })[],
  lede: 'choose an exam and where you are now. the roadmap, the subject balance and the mentoring focus change with you. every program is the same plan and the same price.',
  sample: 'illustrative',
  labels: {
    exam: 'Target exam', stage: 'Academic stage', objective: 'academic objective', subjects: 'subjects covered', approach: 'mentorship approach',
    roadmap: 'preparation roadmap', practice: 'practice', testing: 'testing + assessment', parents: 'parent involvement',
    dash: 'this week', hours: 'study hours', coverage: 'syllabus covered', tests: 'tests this month', focus: 'mentor focus',
  },
  cta: { label: `see SamarthX One · ${inr(pricing.monthly)}/mo`, href: '#pricing' },
  diag: 'free diagnostic for this program',
  list: [
    {
      id: 'jee', anchor: 'p-jee', label: 'JEE', accent: '#ff4f9a', title: 'JEE Main + Advanced', exams: 'JEE Main · JEE Advanced · BITSAT',
      subjects: [{ k: 'Physics', w: 34 }, { k: 'Chemistry', w: 33 }, { k: 'Mathematics', w: 33 }],
      practice: 'daily DPPs, chapter-wise PYQs from 20 years, mixed sets to keep old chapters warm.',
      testing: 'weekly chapter tests, monthly full mocks in the real pattern, All-India Test Series.',
      parents: `a monthly report, alerts on missed tests, ${commitments.ptm}.`,
      stages: [
        {
          id: '11', label: 'Class 11', objective: 'build the base: mechanics, physical chemistry and calculus, without losing school.',
          mentor: 'habits first. a weekly plan around school, and no chapter left as a backlog.',
          roadmap: [{ k: 'Apr–Jul', d: 'foundations + routine' }, { k: 'Aug–Oct', d: 'core class 11 chapters' }, { k: 'Nov–Jan', d: 'first full mocks' }, { k: 'Feb–Mar', d: 'school exams + revision' }],
          dash: { hours: 22, coverage: 28, tests: 4, focus: 'mechanics routine' },
        },
        {
          id: '12', label: 'Class 12', objective: 'finish the syllabus by winter and revise class 11 alongside, for boards and JEE together.',
          mentor: 'balance. class 12 chapters, class 11 revision and boards, planned in the same week.',
          roadmap: [{ k: 'Apr–Aug', d: 'class 12 syllabus' }, { k: 'Sep–Nov', d: 'class 11 revision cycles' }, { k: 'Dec', d: 'JEE Main mocks' }, { k: 'Jan–May', d: 'boards, Main, Advanced' }],
          dash: { hours: 30, coverage: 61, tests: 5, focus: 'electrostatics + revision' },
        },
        {
          id: 'drop', label: 'Dropper', objective: 'one focused year: rebuild the weak chapters, then mock after mock.',
          mentor: 'reset without blame. an honest look at last year, then a realistic 10-month plan.',
          roadmap: [{ k: 'month 1', d: 'reset + diagnostic' }, { k: 'months 2–5', d: 'weak chapters rebuilt' }, { k: 'months 6–8', d: 'full syllabus mocks' }, { k: 'months 9–10', d: 'final revision' }],
          dash: { hours: 38, coverage: 47, tests: 6, focus: 'rebuilding organic' },
        },
      ],
    },
    {
      id: 'neet', anchor: 'p-neet', label: 'NEET', accent: '#8b5cf6', title: 'NEET-UG', exams: 'NEET-UG · boards',
      subjects: [{ k: 'Biology', w: 50 }, { k: 'Chemistry', w: 25 }, { k: 'Physics', w: 25 }],
      practice: 'NCERT line-by-line, daily biology recall, diagram drills, assertion-reason practice.',
      testing: 'weekly chapter tests, monthly full mocks with OMR timing, All-India Test Series.',
      parents: `a monthly report, alerts on missed tests, ${commitments.ptm}.`,
      stages: [
        {
          id: '11', label: 'Class 11', objective: 'read NCERT properly the first time, and make physics a friend early.',
          mentor: 'spaced recall from day one, so biology doesn’t pile up by class 12.',
          roadmap: [{ k: 'Apr–Jul', d: 'NCERT reading habit' }, { k: 'Aug–Oct', d: 'core class 11 units' }, { k: 'Nov–Jan', d: 'first full mocks' }, { k: 'Feb–Mar', d: 'school exams + recall' }],
          dash: { hours: 21, coverage: 31, tests: 4, focus: 'plant physiology recall' },
        },
        {
          id: '12', label: 'Class 12', objective: 'cover class 12 NCERT, revise class 11, and get used to 3 hours 20 minutes of focus.',
          mentor: 'recall and stamina. short daily biology blocks, physics numericals every day.',
          roadmap: [{ k: 'Apr–Aug', d: 'class 12 NCERT' }, { k: 'Sep–Nov', d: 'class 11 revision' }, { k: 'Dec–Feb', d: 'boards + mocks' }, { k: 'Mar–May', d: 'full mocks, OMR timing' }],
          dash: { hours: 29, coverage: 58, tests: 5, focus: 'genetics + optics' },
        },
        {
          id: 'drop', label: 'Dropper', objective: 'turn last year’s near-miss into a plan: recall, accuracy, calm.',
          mentor: 'accuracy over volume. fewer careless marks, protected sleep, steady weeks.',
          roadmap: [{ k: 'month 1', d: 'reset + diagnostic' }, { k: 'months 2–5', d: 'NCERT rebuilt by unit' }, { k: 'months 6–8', d: 'mock every week' }, { k: 'months 9–10', d: 'final revision' }],
          dash: { hours: 36, coverage: 52, tests: 6, focus: 'reducing negative marks' },
        },
      ],
    },
    {
      id: 'olympiad', anchor: 'p-olympiad', label: 'Olympiad', accent: '#ff3b30', title: 'Olympiad & Foundation', exams: 'NSEJS · IOQM · NSEP · NSEC · NSEB',
      subjects: [{ k: 'Mathematics', w: 35 }, { k: 'Physics', w: 25 }, { k: 'Chemistry', w: 20 }, { k: 'Biology', w: 20 }],
      practice: 'weekly problem sets beyond the textbook, proof-writing for maths, stage-wise past papers.',
      testing: 'stage-pattern practice papers and a written review of your solutions, not just the score.',
      parents: 'a calm monthly summary. no rank talk in the foundation years.',
      stages: [
        {
          id: 'found', label: 'Class 8–10', objective: 'build curiosity and a daily habit, with NSEJS and IOQM as the first goals.',
          mentor: 'no rush. a 45-minute daily habit and problems they enjoy.',
          roadmap: [{ k: 'term 1', d: 'habit + school strength' }, { k: 'term 2', d: 'beyond-textbook problems' }, { k: 'term 3', d: 'stage-1 past papers' }, { k: 'exam', d: 'NSEJS · IOQM' }],
          dash: { hours: 8, coverage: 34, tests: 2, focus: 'number theory puzzles' },
        },
        {
          id: 'senior', label: 'Class 11–12', objective: 'go from stage 1 to stage 2 in one subject, without losing JEE or NEET.',
          mentor: 'one subject, deeply. a stage-wise roadmap that sits beside your main preparation.',
          roadmap: [{ k: 'Apr–Aug', d: 'stage-1 depth' }, { k: 'Sep–Nov', d: 'NSE papers' }, { k: 'Dec–Jan', d: 'stage-2 problems' }, { k: 'Feb', d: 'INO preparation' }],
          dash: { hours: 12, coverage: 46, tests: 3, focus: 'proof-writing' },
        },
      ],
    },
  ] as Program[],
};

/* ───────────────────────── 07 · mentor matching ───────────────────────── */
export type Challenge = 'backlog' | 'consistency' | 'mocks' | 'concepts' | 'time' | 'strategy';
export const match = {
  eyebrow: 'find your starting point',
  lines: ['Different students.', 'Different struggles.', { serif: 'Different plans.' }] as (string | { serif: string })[],
  lede: 'four quick questions. you’ll see the kind of mentoring approach that fits, and what the first weeks could look like. nothing is sent anywhere.',
  honest: 'a suggested starting point from your answers, not an automated match. your actual mentor is matched by a person, after a free consultation.',
  steps: ['target exam', 'academic stage', 'biggest challenge', 'your approach'],
  exams: [
    { id: 'jee', label: 'JEE', d: 'Main + Advanced' },
    { id: 'neet', label: 'NEET', d: 'NEET-UG' },
    { id: 'olympiad', label: 'Olympiad', d: 'NSE · IOQM · NSEJS' },
    { id: 'unsure', label: 'not sure yet', d: 'help me choose' },
  ],
  stagesByExam: {
    jee: [{ id: '11', label: 'Class 11' }, { id: '12', label: 'Class 12' }, { id: 'drop', label: 'Dropper' }],
    neet: [{ id: '11', label: 'Class 11' }, { id: '12', label: 'Class 12' }, { id: 'drop', label: 'Dropper' }],
    olympiad: [{ id: 'found', label: 'Class 8–10' }, { id: 'senior', label: 'Class 11–12' }],
    unsure: [{ id: 'found', label: 'Class 8–10' }, { id: '11', label: 'Class 11' }, { id: '12', label: 'Class 12' }, { id: 'drop', label: 'Dropper' }],
  } as Record<string, { id: string; label: string }[]>,
  challenges: [
    { id: 'backlog', label: 'too many backlogs', icon: '≡' },
    { id: 'consistency', label: 'can’t stay consistent', icon: '∿' },
    { id: 'mocks', label: 'low mock scores', icon: '↘' },
    { id: 'concepts', label: 'concepts don’t click', icon: '?' },
    { id: 'time', label: 'poor time management', icon: '◔' },
    { id: 'strategy', label: 'confused about strategy', icon: '⌖' },
  ] as { id: Challenge; label: string; icon: string }[],
  results: {
    backlog: {
      title: 'a backlog recovery plan',
      approach: 'your mentor sorts the backlog by exam weight and difficulty, then fits it into normal weeks in small pieces, so new chapters don’t become tomorrow’s backlog.',
      spec: ['backlog recovery', 'planning'],
      weeks: ['week 1: list every pending chapter, honestly', 'week 2: two old chapters + current ones, nothing skipped', 'week 3: first test on recovered chapters'],
      offer: { label: `Backlog Khatam Bootcamp · ${inr(pricing.addons.backlog)}, 30 days`, href: lead('addon-backlog', { from: 'match' }) },
    },
    consistency: {
      title: 'a consistency-first plan',
      approach: 'smaller daily targets you can actually hit, streaks that forgive a bad day, and a mentor who checks in when a week goes quiet.',
      spec: ['habits + accountability', 'planning'],
      weeks: ['week 1: a 3-hour day you can keep, not a 10-hour one you can’t', 'week 2: daily targets + one weekly review', 'week 3: add one hour where it’s working'],
      offer: { label: 'the 7-day consistency challenge · free', href: lead('challenge', { from: 'match' }) },
    },
    mocks: {
      title: 'a mock-analysis plan',
      approach: 'every mock is read for patterns: which chapters, which question types, where time went. the next week is built from what the mock showed.',
      spec: ['test analysis', 'exam strategy'],
      weeks: ['week 1: your last two mocks, analysed question by question', 'week 2: fix the top 3 patterns, nothing else', 'week 3: a mock to check whether it worked'],
      offer: { label: `Mock + Mentor Review · ${inr(pricing.starter.mockReview)}`, href: lead('mock99', { from: 'match' }) },
    },
    concepts: {
      title: 'a concept-rebuilding plan',
      approach: 'your mentor finds the root concept behind the confusion, and rebuilds from there with notes, short sets and doubts answered within 24 hours.',
      spec: ['subject mentor', 'doubt guidance'],
      weeks: ['week 1: find the root gaps behind wrong answers', 'week 2: rebuild one concept, with short daily sets', 'week 3: a chapter test to check it stuck'],
      offer: { label: 'Free Diagnostic Test · 90 minutes', href: lead('diagnostic', { from: 'match' }) },
    },
    time: {
      title: 'a time-management plan',
      approach: 'a week planned around your real school or coaching hours, with timed practice so speed is trained instead of hoped for.',
      spec: ['planning', 'exam strategy'],
      weeks: ['week 1: log a real week, hour by hour', 'week 2: a plan built around it, with buffer time', 'week 3: timed sets, 2–3 minutes a question'],
      offer: { label: `Exam Strategy Blueprint · ${inr(pricing.starter.blueprint)}`, href: lead('blueprint', { from: 'match' }) },
    },
    strategy: {
      title: 'a clear preparation strategy',
      approach: 'which chapters first, how much of each subject, when to start mocks and what to skip. one plan, explained, so you stop second-guessing.',
      spec: ['academic strategy', 'planning'],
      weeks: ['week 1: where you stand, subject by subject', 'week 2: a plan to exam day, phase by phase', 'week 3: the first phase, with weekly check-ins'],
      offer: { label: `Exam Strategy Blueprint · ${inr(pricing.starter.blueprint)}`, href: lead('blueprint', { from: 'match' }) },
    },
  } as Record<Challenge, { title: string; approach: string; spec: string[]; weeks: string[]; offer: { label: string; href: string } }>,
  restart: 'start over',
  back: 'back',
  consult: 'talk to a mentor about this',
  profile: 'your preparation profile',
  empty: 'your answers appear here',
};

/* ───────────────────────── 08 · a week with your mentor ───────────────────────── */
export type DayPlan = { d: string; full: string; k: string; blocks: { t: string; k: string; tag?: 'mentor' | 'test' | 'new' | 'moved' }[]; targets: string[]; note: string };
export const week = {
  eyebrow: 'a week with SamarthX',
  lines: ['What a week with your mentor', { serif: 'actually looks like.' }] as (string | { serif: string })[],
  lede: `an illustrative week for a class 12 JEE student. your mentor writes the plan, checks in during the week and reviews the test. ${commitments.sessions}, ${commitments.doubts}.`,
  sample: 'illustrative week',
  behindLabel: 'fell behind this week?',
  behindOn: 'plan adapted',
  behindNote: 'Wednesday’s set ran long and Thursday got missed. here is how the rest of the week bends instead of breaking.',
  sessionNote: `1:1 video session on alternate Sundays (${commitments.sessionsShort}). in-app check-ins every other day.`,
  targetsLabel: 'study targets',
  mentorLabel: 'from your mentor',
  normal: [
    {
      d: 'Mon', full: 'Monday', k: 'weekly academic planning',
      blocks: [{ t: '6:30 a.m.', k: 'the week’s plan arrives in the app', tag: 'mentor' }, { t: '5:00 p.m.', k: 'electrostatics: new concepts' }, { t: '8:30 p.m.', k: '1 DPP · 15 questions' }],
      targets: ['read the plan', 'electrostatics notes, part 1', 'DPP 14'],
      note: 'This week: electrostatics first, organic revision on Thursday. Mock on Sunday.',
    },
    {
      d: 'Tue', full: 'Tuesday', k: 'concept revision',
      blocks: [{ t: '5:00 p.m.', k: 'electrostatics: Gauss’s law' }, { t: '7:30 p.m.', k: 'revise last week’s chapter (30 min)' }, { t: '9:00 p.m.', k: 'post doubts in the app' }],
      targets: ['Gauss’s law notes', 'revision: current electricity', 'post 2 doubts'],
      note: 'Post the doubts tonight. They are answered within 24 hours, so they’re clear before Thursday.',
    },
    {
      d: 'Wed', full: 'Wednesday', k: 'targeted practice',
      blocks: [{ t: '5:00 p.m.', k: 'timed set: electrostatics, 20 Qs' }, { t: '7:30 p.m.', k: 'maths: definite integration' }, { t: '9:00 p.m.', k: 'check-in message', tag: 'mentor' }],
      targets: ['timed set, 2.5 min a question', 'integration DPP', 'reply to the check-in'],
      note: 'Time yourself honestly. A slow right answer is useful data.',
    },
    {
      d: 'Thu', full: 'Thursday', k: 'difficult chapter review',
      blocks: [{ t: '5:00 p.m.', k: 'organic: GOC, from the error log' }, { t: '7:30 p.m.', k: 'redo last mock’s wrong answers' }, { t: '9:00 p.m.', k: 'short break. really.' }],
      targets: ['GOC error log, 12 entries', 'redo 8 wrong answers', 'sleep by 11'],
      note: 'The hard chapter goes early in the evening, when your head is clearest.',
    },
    {
      d: 'Fri', full: 'Friday', k: 'progress check',
      blocks: [{ t: '5:00 p.m.', k: 'chapter test: electrostatics' }, { t: '7:00 p.m.', k: 'see the analysis' }, { t: '9:00 p.m.', k: 'progress check-in', tag: 'mentor' }],
      targets: ['chapter test', 'read the analysis', 'mark 3 patterns'],
      note: 'I’ll read your test tonight. Mark the three questions you want to talk about.',
    },
    {
      d: 'Sat', full: 'Saturday', k: 'revision and preparation',
      blocks: [{ t: '10:00 a.m.', k: 'formula sheet, rewritten from memory' }, { t: '4:00 p.m.', k: 'mixed revision set' }, { t: '8:00 p.m.', k: 'mock prep: sleep early' }],
      targets: ['formula sheet', 'mixed set, 25 Qs', 'pack for the mock'],
      note: 'No new chapters today. Tomorrow you just need a rested head.',
    },
    {
      d: 'Sun', full: 'Sunday', k: 'mock examination + review',
      blocks: [{ t: '9:00 a.m.', k: 'full mock · 3 hours', tag: 'test' }, { t: '4:00 p.m.', k: 'analysis: chapters, time, mistakes' }, { t: '6:00 p.m.', k: '1:1 video review (alternate Sundays)', tag: 'mentor' }],
      targets: ['full mock', 'error log updated', 'next week drafted'],
      note: 'Whatever the score, we read it together. Next week’s plan comes from this paper.',
    },
  ] as DayPlan[],
  // the same week after a missed Thursday: only what changes is listed, by day index
  behind: {
    3: {
      k: 'missed: rest + a short catch-up',
      blocks: [{ t: '—', k: 'Thursday missed (it happens)', tag: 'moved' }, { t: '9:00 p.m.', k: '20-min catch-up: GOC basics only', tag: 'new' }],
      targets: ['20 minutes, not 3 hours', 'tell your mentor what happened'],
      note: 'One missed day doesn’t need three days of guilt. We move it, we don’t pile it up.',
    },
    4: {
      k: 'progress check, lighter',
      blocks: [{ t: '5:00 p.m.', k: 'chapter test: electrostatics' }, { t: '7:00 p.m.', k: 'organic: GOC (moved from Thursday)', tag: 'moved' }, { t: '9:00 p.m.', k: 'progress check-in', tag: 'mentor' }],
      targets: ['chapter test', 'GOC error log, 6 entries', 'mark 3 patterns'],
      note: 'Half the GOC work today, half on Saturday. The test stays where it is.',
    },
    5: {
      k: 'revision + catch-up',
      blocks: [{ t: '10:00 a.m.', k: 'GOC: the other half', tag: 'moved' }, { t: '4:00 p.m.', k: 'mixed set, shorter (15 Qs)', tag: 'new' }, { t: '8:00 p.m.', k: 'mock prep: sleep early' }],
      targets: ['GOC error log, 6 entries', 'mixed set, 15 Qs', 'sleep by 10:30'],
      note: 'The formula sheet can wait a week. Sleep before the mock can’t.',
    },
  } as Record<number, Omit<DayPlan, 'd' | 'full'>>,
};

/* ───────────────────────── 10 · the mentor difference ───────────────────────── */
export const difference = {
  eyebrow: 'the mentor difference',
  lines: ['The syllabus didn’t change.', { serif: 'The direction did.' }] as (string | { serif: string })[],
  lede: 'same student, same books, same hours. drag the line to see what changes when someone helps you organise it.',
  before: 'before mentorship',
  after: 'with mentorship',
  handle: 'Drag to organise the desk',
  note: 'no rank guarantees. just a week that makes sense.',
  // each item turns from a chaos note into a plan card as the slider passes it
  items: [
    { chaos: 'timetable_v7_FINAL', order: 'week 14: 6 clear targets', k: 'plan' },
    { chaos: 'physics ch 3–9 (???)', order: 'gaps: ch 4 + ch 7 only', k: 'gaps' },
    { chaos: 'same sign error. again.', order: 'test feedback: 3 fixes', k: 'feedback' },
    { chaos: 'which chapter first??', order: 'revision: thermo → GOC', k: 'revision' },
    { chaos: 'mock tomorrow 😰', order: 'sunday mock: just data', k: 'direction' },
    { chaos: '14 tabs open', order: 'one plan, one place', k: 'plan' },
    { chaos: 'half-done DPP 9', order: 'DPP 9 ✓ · DPP 10 today', k: 'feedback' },
    { chaos: 'organic later. maybe.', order: 'organic: thursday, 5 p.m.', k: 'revision' },
  ],
  pairs: [
    ['random study schedules', 'structured weekly targets'],
    ['unfinished chapters', 'identified learning gaps'],
    ['repeated mistakes', 'actionable test feedback'],
    ['unclear priorities', 'focused revision'],
    ['exam anxiety', 'clear academic direction'],
  ] as [string, string][],
};

/* ───────────────────────── 11 · parents ───────────────────────── */
export const parents = {
  eyebrow: 'for parents',
  lines: ['Less worrying.', { serif: 'More understanding.' }] as (string | { serif: string })[],
  lede: 'parents see how preparation is going, without becoming another source of pressure. switch the view: the same week, shown to the person who needs it.',
  sample: 'sample dashboard · fictional student',
  views: [
    { id: 'student', label: 'student view' },
    { id: 'parent', label: 'parent view' },
  ] as const,
  // one tile per slot; the same slot means a different thing to each audience
  tiles: [
    {
      k: 'this week',
      student: { h: 'targets', v: '18 / 24', d: '6 left. Saturday is lighter.' },
      parent: { h: 'preparation consistency', v: '6 of 7 days', d: 'studied on 6 days this week. steady.' },
    },
    {
      k: 'progress',
      student: { h: 'chapter test', v: '31 / 40', d: 'electrostatics · 3 silly mistakes' },
      parent: { h: 'academic progress', v: 'improving', d: 'chapter tests up over the last month. physics is strongest.' },
    },
    {
      k: 'mentor',
      student: { h: 'from your mentor', v: '“GOC first.”', d: 'thursday, 5 p.m. then send me the wrong ones.' },
      parent: { h: 'mentor observation', v: 'calmer', d: 'more focused this month. organic needs patience, not pressure.' },
    },
    {
      k: 'next',
      student: { h: 'up next', v: 'Sun, 9 a.m.', d: 'full mock · 1:1 review at 6 p.m.' },
      parent: { h: 'upcoming milestones', v: '2 dates', d: 'sunday mock · quarterly PTM on the 28th' },
    },
    {
      k: 'support',
      student: { h: 'practise next', v: 'GOC · rolling', d: 'two short sets in your plan' },
      parent: { h: 'where support helps', v: 'sleep + calm', d: 'help protect sleep before the mock. ask about the week, not the score.' },
    },
    {
      k: 'talk',
      student: { h: 'doubts', v: '2 open', d: 'answered within 24h' },
      parent: { h: 'parent consultation', v: 'any time', d: 'book a call with the mentor. the student is welcome too.' },
    },
  ],
  list: [
    'academic progress reports, every month',
    'mentor observations in plain language',
    'preparation consistency, not surveillance',
    'upcoming tests and milestones',
    'areas where home support helps',
    `parent consultations and ${commitments.ptm}`,
  ],
  report: { label: 'see a sample parent report (PDF)', href: '/sample-parent-report.pdf' },
  call: 'talk to us as a parent',
};

/* ───────────────────────── 12 · trust ───────────────────────── */
export const trust = {
  eyebrow: 'trust + transparency',
  lines: ['Credibility comes from', { serif: 'what we can show you.' }] as (string | { serif: string })[],
  lede: 'we are a new platform. so instead of big numbers, here is exactly how mentors are chosen, how their guidance is checked, and which parts of this page are commitments versus illustrations.',
  // flip to true once the owner confirms the selection process below; until then it carries a visible label
  selectionConfirmed: false,
  selectionPending: 'our selection process · being finalised before launch',
  selectionTitle: 'how mentors are chosen',
  selection: [
    { k: 'subject depth', d: 'a written test in their own subject, at exam level.' },
    { k: 'teaching demo', d: 'explain a hard concept to a student, simply, with questions in between.' },
    { k: 'the hard conversation', d: 'a role-played 1:1 after a bad mock, and a call with a worried parent.' },
    { k: 'background check', d: 'qualifications and references verified before any student is assigned.' },
    { k: 'trained + supervised', d: 'mentoring training, then a supervised first month.' },
  ],
  evalTitle: 'how guidance is checked',
  evaluation: [
    'every 1:1 leaves session notes that a senior mentor can review',
    'students and parents rate the mentoring every month',
    'plans are checked: were they realistic, and were they followed?',
    'any family can ask for a different mentor, no questions asked',
  ],
  ledgerTitle: 'what is on this page',
  ledgerSub: 'tap a label to see every claim in it.',
  ledger: [
    { id: 'commit', label: 'commitments', d: 'in every plan, and you can hold us to them', items: [commitments.sessions, commitments.plan, commitments.doubts, commitments.tests, commitments.reports, commitments.ptm] },
    { id: 'illus', label: 'illustrations', d: 'labelled on the page, to show how things work', items: ['mentor profiles', 'the mentorship workspace', 'student dashboards and scores', 'the year-long student story', 'the weekly calendar'] },
    { id: 'later', label: 'not shown until verified', d: 'we will publish these only with a source', items: ['results, ranks and selections', 'student and parent testimonials', 'enrolment numbers', 'verified mentor names and qualifications'] },
  ],
};

/* ───────────────────────── 15 · final CTA ───────────────────────── */
export const finale = {
  eyebrow: 'start with a conversation',
  lines: ['You bring the dream.', { serif: 'We’ll help you find the direction.' }] as (string | { serif: string })[],
  lede: 'start with a conversation. understand where you stand, what you need and how the right mentorship can help.',
  primary: 'book a free mentor consultation',
  secondary: { label: 'explore your preparation plan', href: '#programs' },
  parent: 'talk to us as a parent',
  steps: [
    { k: '15 minutes', d: 'a call with a mentor, on WhatsApp or video' },
    { k: 'where you stand', d: 'your exam, your stage, what’s hard right now' },
    { k: 'a next step', d: 'you leave with one clear thing to do this week' },
  ],
  promise: 'free · no payment details · no hard sell · parents welcome',
};

/* ───────────────────────── consultation sheet ───────────────────────── */
export const consult = {
  title: 'book a free mentor consultation',
  sub: 'a 15-minute call. tell us a little, then continue on WhatsApp or the form. nothing is sent until you choose.',
  who: { label: 'I am', options: [{ id: 'student', label: 'a student' }, { id: 'parent', label: 'a parent' }] },
  exam: { label: 'preparing for', options: [{ id: 'JEE', label: 'JEE' }, { id: 'NEET', label: 'NEET' }, { id: 'Olympiad', label: 'Olympiad' }, { id: 'not sure', label: 'not sure' }] },
  stage: { label: 'stage', options: [{ id: 'class 8–10', label: 'class 8–10' }, { id: 'class 11', label: 'class 11' }, { id: 'class 12', label: 'class 12' }, { id: 'dropper', label: 'dropper' }] },
  time: { label: 'best time to call', options: [{ id: 'morning', label: 'morning' }, { id: 'evening', label: 'evening' }, { id: 'weekend', label: 'weekend' }] },
  noteLabel: 'anything we should know? (optional)',
  notePlaceholder: 'e.g. organic is the hard part, or we have a coaching timetable already',
  whatsapp: 'continue on WhatsApp',
  form: 'or use the online form',
  formOnly: 'continue to the booking form',
  call: 'or call',
  email: 'send by email',
  soonTitle: 'online booking opens very soon.',
  soon: 'we’re setting up our booking lines right now. please check back in a day or two; your answers above are ready to send the moment it opens.',
  close: 'close',
  privacy: 'we use this only to arrange the call.',
  message: (a: Record<string, string>) =>
    `Hi ${brand.name}, I'd like a free mentor consultation. I am ${a.who === 'parent' ? 'a parent' : 'a student'}, preparing for ${a.exam}, ${a.stage}. Best time: ${a.time}.${a.focus ? ` Focus: ${a.focus}.` : ''}${a.note ? ` Note: ${a.note}` : ''}`,
  whatsappHref: (a: Record<string, string>) => WHATSAPP_URL(consult.message(a)),
  formHref: (a: Record<string, string>) => lead('consultation', a),
};
