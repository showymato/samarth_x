// ─────────────────────────────────────────────────────────────
// Header navigation + search index. Every destination is a section that exists on this page;
// `select` also switches the program explorer (#programs) to that exam/stage.
// There are no separate course pages, login or app routes: nothing here pretends there are.
// ─────────────────────────────────────────────────────────────
import { faq, inr, pricing } from './content';

export type Icon = 'target' | 'layers' | 'user' | 'compass' | 'book' | 'flask' | 'spark' | 'grid' | 'chart' | 'doc' | 'info';
export type NavLink = { label: string; d?: string; href: string; icon?: Icon; select?: { exam: 'jee' | 'neet' | 'olympiad'; stage?: string } };
export type NavGroup = { h: string; links: NavLink[] };
export type NavMenu = { id: string; label: string; groups: NavGroup[]; foot?: { label: string; d: string; href: string } };

const plan = { label: `SamarthX One · ${inr(pricing.monthly)}/mo`, d: 'every program, one plan, one price', href: '#pricing' };

export const menus: NavMenu[] = [
  {
    id: 'jee',
    label: 'JEE',
    groups: [
      {
        h: 'exams',
        links: [
          { label: 'JEE Main', d: 'Physics · Chemistry · Maths, BITSAT too', href: '#programs', icon: 'target', select: { exam: 'jee', stage: '12' } },
          { label: 'JEE Advanced', d: 'depth, multi-concept problems, timing', href: '#programs', icon: 'spark', select: { exam: 'jee', stage: '12' } },
        ],
      },
      {
        h: 'your stage',
        links: [
          { label: 'Class 11', d: 'build the base, keep school', href: '#programs', icon: 'layers', select: { exam: 'jee', stage: '11' } },
          { label: 'Class 12', d: 'boards and JEE, in one week', href: '#programs', icon: 'layers', select: { exam: 'jee', stage: '12' } },
          { label: 'Droppers', d: 'one focused year, rebuilt', href: '#programs', icon: 'layers', select: { exam: 'jee', stage: 'drop' } },
        ],
      },
      {
        h: 'with your mentor',
        links: [
          { label: 'Personal Mentorship', d: 'one person who knows your plan', href: '#mentorship', icon: 'user' },
          { label: 'Preparation Strategy', d: 'four questions, a starting plan', href: '#match', icon: 'compass' },
        ],
      },
    ],
    foot: plan,
  },
  {
    id: 'neet',
    label: 'NEET',
    groups: [
      {
        h: 'exam',
        links: [{ label: 'NEET UG', d: 'Biology · Chemistry · Physics', href: '#programs', icon: 'target', select: { exam: 'neet', stage: '12' } }],
      },
      {
        h: 'your stage',
        links: [
          { label: 'Class 11', d: 'read NCERT properly, first time', href: '#programs', icon: 'layers', select: { exam: 'neet', stage: '11' } },
          { label: 'Class 12', d: 'recall, stamina, OMR timing', href: '#programs', icon: 'layers', select: { exam: 'neet', stage: '12' } },
          { label: 'Droppers', d: 'accuracy over volume', href: '#programs', icon: 'layers', select: { exam: 'neet', stage: 'drop' } },
        ],
      },
      {
        h: 'with your mentor',
        links: [
          { label: 'Personal Mentorship', d: 'one person who knows your plan', href: '#mentorship', icon: 'user' },
          { label: 'NCERT Preparation', d: 'line-by-line, diagrams, recall', href: '#programs', icon: 'book', select: { exam: 'neet', stage: '11' } },
        ],
      },
    ],
    foot: plan,
  },
  {
    id: 'courses',
    label: 'Courses',
    groups: [
      {
        h: 'programs',
        links: [
          { label: 'JEE Mentorship', d: 'class 11 · 12 · droppers', href: '#programs', icon: 'target', select: { exam: 'jee' } },
          { label: 'NEET Mentorship', d: 'class 11 · 12 · droppers', href: '#programs', icon: 'flask', select: { exam: 'neet' } },
          { label: 'Olympiad Programs', d: 'NSE · IOQM · INO, class 11–12', href: '#programs', icon: 'spark', select: { exam: 'olympiad', stage: 'senior' } },
          { label: 'Foundation Programs', d: 'class 8–10 · NSEJS · IOQM', href: '#programs', icon: 'layers', select: { exam: 'olympiad', stage: 'found' } },
        ],
      },
    ],
    foot: { label: 'Explore all courses', d: 'roadmaps, subjects and a sample week', href: '#programs' },
  },
];

export const links: NavLink[] = [
  { label: 'Test Series', href: '#p-tests', icon: 'chart' },
  { label: 'Study Material', href: '#coaching', icon: 'book' },
  { label: 'About Us', href: '#trust', icon: 'info' },
];

export const cta = { label: 'Get Started', href: '#match' };

export const login = {
  label: 'Login',
  title: 'The SamarthX app',
  body: 'student and parent logins are created when you enrol. new here? start with a free consultation.',
  primary: 'book a free consultation',
  secondary: { label: 'see the plan', href: '#pricing' },
};

/* ── search: sections, programs, offers and every FAQ question ── */
export type SearchItem = { label: string; hint: string; href: string; kind: 'section' | 'program' | 'question' | 'action'; keys?: string; select?: NavLink['select']; action?: 'consult' };

export const searchIndex: SearchItem[] = [
  { label: 'Book a free mentor consultation', hint: '15 minutes · parents welcome', href: '#consult', kind: 'action', action: 'consult', keys: 'call talk book demo contact whatsapp' },
  { label: 'Find your starting point', hint: 'four questions → a suggested plan', href: '#match', kind: 'action', keys: 'get started match quiz backlog consistency' },
  { label: 'The mentorship experience', hint: 'what a mentor actually does', href: '#mentorship', kind: 'section', keys: 'mentor 1:1 one to one guidance' },
  { label: 'Meet your mentors', hint: 'profiles · filters', href: '#mentors', kind: 'section', keys: 'faculty teachers people' },
  { label: 'Study material + coaching', hint: 'notes, DPPs, PYQs, the improvement loop', href: '#coaching', kind: 'section', keys: 'notes dpp pyq material coaching compare' },
  { label: 'Free diagnostic, scholarship, predictor', hint: 'start here · free', href: '#start', kind: 'section', keys: 'free test diagnostic scholarship college predictor rank' },
  { label: 'Programs', hint: 'JEE · NEET · Olympiad · Foundation', href: '#programs', kind: 'section', keys: 'courses roadmap class 11 12 dropper' },
  { label: 'A week with your mentor', hint: 'day by day', href: '#week', kind: 'section', keys: 'schedule timetable calendar week' },
  { label: 'A year, eight chapters', hint: 'the student journey', href: '#timeline', kind: 'section', keys: 'journey story year' },
  { label: 'Test Series', hint: 'chapter tests, full mocks, All-India Test Series', href: '#p-tests', kind: 'section', keys: 'mock tests aits analysis' },
  { label: 'For parents', hint: 'reports, observations, consultations', href: '#parents', kind: 'section', keys: 'parent report dashboard ptm' },
  { label: 'About us · trust', hint: 'how mentors are chosen', href: '#trust', kind: 'section', keys: 'about trust selection transparency' },
  { label: 'Pricing · SamarthX One', hint: `from ${inr(pricing.monthly)}/mo`, href: '#pricing', kind: 'section', keys: 'price fees plan monthly quarterly annual trial' },
  { label: 'Add-ons', hint: 'extra 1:1s, doubt pass, counselling', href: '#addons', kind: 'section', keys: 'addon extra doubt counselling backlog printed' },
  { label: 'Questions parents ask', hint: 'FAQ', href: '#faq', kind: 'section', keys: 'faq questions refund' },
  ...menus.flatMap((m) =>
    m.groups.flatMap((g) =>
      g.links.filter((l) => l.select).map((l) => ({ label: `${m.label === 'Courses' ? '' : `${m.label} · `}${l.label}`, hint: l.d ?? '', href: l.href, kind: 'program' as const, select: l.select })),
    ),
  ),
  ...faq.items.map((f) => ({ label: f.q, hint: 'FAQ', href: '#faq', kind: 'question' as const, keys: f.a })),
];
