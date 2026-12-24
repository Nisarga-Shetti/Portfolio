import { AppWindow, Banknote, Bot, Briefcase, Calculator, CalendarDays, Clapperboard, Clock, CloudSun, Droplets, Film, FileText, HelpCircle, KeyRound, Lock, MessageSquare, QrCode, Search, ShieldCheck, ShoppingBag, ShoppingCart, User, Users, Wallet, type LucideIcon } from 'lucide-react';

const themes: Record<string, [string, LucideIcon, LucideIcon, LucideIcon]> = {
  'Collab-AI': ['#4c1d95', MessageSquare, Bot, Users],
  'Online Shopping': ['#9d174d', ShoppingBag, ShoppingCart, Banknote],
  'QR Code Generator': ['#0f766e', Search, QrCode, AppWindow],
  'Movie Searcher': ['#7f1d1d', Film, Clapperboard, Search],
  'Weather Application': ['#1d4ed8', Droplets, CloudSun, Search],
  'Quiz Application': ['#6d28d9', HelpCircle, HelpCircle, Clock],
  'Expense Tracker': ['#166534', Banknote, Wallet, FileText],
  'Password Generator': ['#334155', KeyRound, ShieldCheck, Lock],
  'Responsive Login Signup': ['#3730a3', Lock, User, KeyRound],
  'Job Portal': ['#92400e', FileText, Briefcase, Search],
  Form: ['#1e40af', User, FileText, ShieldCheck],
  'Time Table': ['#155e75', Clock, CalendarDays, FileText],
  'Simple Calculator': ['#9a3412', Banknote, Calculator, FileText],
  'Live Clock': ['#0e7490', CalendarDays, Clock, CalendarDays],
  Calculator: ['#854d0e', FileText, Calculator, Banknote],
};

function Construction() {
  const towers = [[20, 70, 46], [72, 45, 52], [130, 85, 40], [268, 60, 48]];
  return (
    <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMax slice" className="h-full w-full" role="img" aria-label="Buildings under construction with a crane">
      <rect width="360" height="150" fill="#1e2a4a" />
      <circle cx="315" cy="30" r="16" fill="#fcd34d" />
      {towers.map(([x, y, w]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={140 - y} fill="#64748b" />
          {Array.from({ length: Math.floor((130 - y) / 16) }, (_, r) =>
            [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={x + 6 + c * (w / 3 - 2)} y={y + 8 + r * 16} width="7" height="8" fill="#fde68a" />)
          )}
        </g>
      ))}
      <g stroke="#fbbf24" strokeWidth="3" fill="none">
        <path d="M196 140V22M210 140V22M196 140l14-20-14-20 14-20-14-20 14-20-14-18M160 22h112M203 6l-43 16M203 6l69 16M203 6v16" />
        <path d="M250 22v50" strokeWidth="1.5" />
      </g>
      <rect x="236" y="72" width="28" height="8" fill="#f97316" />
      <rect y="140" width="360" height="10" fill="#92400e" />
    </svg>
  );
}

export function ProjectArt({ title }: { title: string }) {
  if (title === 'Construction360') return <Construction />;
  const [color, Left, Main, Right] = themes[title] ?? ['#1e3a8a', AppWindow, AppWindow, AppWindow];
  return (
    <div aria-hidden="true" className="flex h-full w-full items-center justify-center gap-8 text-white" style={{ background: `radial-gradient(circle, ${color}, #0A0F24)` }}>
      <Left className="h-8 w-8 -rotate-12 opacity-50" />
      <Main className="h-16 w-16" strokeWidth={1.5} />
      <Right className="h-8 w-8 rotate-12 opacity-50" />
    </div>
  );
}