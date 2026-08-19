import { useState, useMemo, useCallback } from "react";
import {
  Zap, Calendar, MapPin, Clock, Users, Search, ChevronRight, ChevronLeft,
  QrCode, CheckCircle2, XCircle, TrendingUp, DollarSign, Award, Bell, Settings,
  LayoutDashboard, LogOut, User, FileText, BarChart3,
  PlusCircle, Trash2, Edit3, Eye, Download, Upload, Shield, UserCog, Menu, X,
  ArrowRight, Sparkles, CreditCard, Ticket, ClipboardList, Building2,
  Check, AlertCircle, Layers, Send, RefreshCw, Wand2, Target, Percent, UserCheck,
  CalendarClock, Plus, ImageIcon, ToggleLeft, Loader2
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

/* ============================== DESIGN TOKENS ============================== */
const FONT_IMPORT = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap";

const COLORS = {
  blue: "#4E7FFF",
  violet: "#9D5CFF",
  magenta: "#FF5CA8",
  success: "#3DDC97",
  warning: "#FFB84D",
  danger: "#FF5C7A",
};

/* ============================== MOCK DATA ============================== */
const CATEGORIES = ["Hackathon", "Workshop", "Seminar", "Competition", "Conference", "Bootcamp"];

const EVENTS = [
  {
    id: "ev1", name: "PRISMTECH Hackathon 2026", organizer: "Prism AI Labs",
    category: "Hackathon", date: "2026-09-12", endDate: "2026-09-14", time: "09:00 AM",
    location: "IIT Convergence Hall, Hyderabad", mode: "Offline", fee: 499,
    registered: 842, capacity: 1000, deadline: "2026-09-05", banner: "spectrum",
    description: "A 36-hour national-level hackathon where student teams build working prototypes solving real problems in climate, health, and civic tech. Mentors from top startups will guide teams through the build.",
    rules: ["Teams of 2-4 members only.", "All code must be written during the event window.", "Use of open-source libraries is allowed; plagiarized submissions will be disqualified.", "Final demo must run live — no pre-recorded videos."],
    eligibility: "Open to all undergraduate and postgraduate students. Valid college ID required at check-in.",
    schedule: [
      { time: "Day 1, 09:00 AM", title: "Opening Ceremony & Problem Statements" },
      { time: "Day 1, 11:00 AM", title: "Hacking Begins" },
      { time: "Day 2, 06:00 PM", title: "Mentor Round" },
      { time: "Day 3, 09:00 AM", title: "Final Submissions Due" },
      { time: "Day 3, 02:00 PM", title: "Demos & Judging" },
      { time: "Day 3, 06:00 PM", title: "Awards & Closing" },
    ],
    prizes: ["₹1,00,000 — Winner", "₹50,000 — Runner-up", "₹25,000 — Best Sustainability Hack", "Internship interviews for top 10 teams"],
    speakers: [{ name: "Ananya Rao", role: "CTO, NimbusStack" }, { name: "Dev Malhotra", role: "Founder, Fieldnote AI" }],
    faqs: [{ q: "Can I join without a team?", a: "Yes — we host a team-formation mixer the evening before the event starts." }, { q: "Is accommodation provided?", a: "Yes, for outstation participants, on a first-come basis." }],
    teamEvent: true,
  },
  {
    id: "ev2", name: "AI Innovation Summit", organizer: "TechSphere Council",
    category: "Conference", date: "2026-09-20", endDate: "2026-09-20", time: "10:00 AM",
    location: "Online", mode: "Online", fee: 0,
    registered: 3120, capacity: 5000, deadline: "2026-09-18", banner: "nebula",
    description: "A single-day virtual summit bringing together researchers and builders to discuss applied AI, agentic systems, and responsible deployment at scale.",
    rules: ["One login per registration.", "Sessions are recorded and shared with registered attendees only."],
    eligibility: "Open to everyone — students, professionals, and researchers.",
    schedule: [{ time: "10:00 AM", title: "Keynote: The Next Decade of AI" }, { time: "12:00 PM", title: "Panel: Agentic Systems in Production" }, { time: "03:00 PM", title: "Workshop: Fine-tuning on a Budget" }],
    prizes: [],
    speakers: [{ name: "Dr. Meera Iyer", role: "Research Lead, Solstice AI" }],
    faqs: [{ q: "Will I get a certificate?", a: "Yes, e-certificates are issued to all attendees who complete at least 3 sessions." }],
    teamEvent: false,
  },
  {
    id: "ev3", name: "Women in Technology Workshop", organizer: "SheBuilds Foundation",
    category: "Workshop", date: "2026-08-28", endDate: "2026-08-28", time: "11:00 AM",
    location: "Innovation Center, Bengaluru", mode: "Offline", fee: 199,
    registered: 156, capacity: 200, deadline: "2026-08-25", banner: "aurora",
    description: "A hands-on full-day workshop covering technical interview prep, negotiation, and building a personal brand in tech, led by senior engineers.",
    rules: ["Bring your own laptop.", "Open to all genders; priority given to women in STEM."],
    eligibility: "Students and early-career professionals.",
    schedule: [{ time: "11:00 AM", title: "Technical Interview Bootcamp" }, { time: "02:00 PM", title: "Negotiation Roleplay" }, { time: "04:00 PM", title: "Networking Mixer" }],
    prizes: [],
    speakers: [{ name: "Priya Sundaram", role: "Sr. Engineer, Vertex Labs" }],
    faqs: [{ q: "Is lunch provided?", a: "Yes, lunch and refreshments are included." }],
    teamEvent: false,
  },
  {
    id: "ev4", name: "Cyber Security Challenge", organizer: "SecureNet Club",
    category: "Competition", date: "2026-09-05", endDate: "2026-09-05", time: "09:30 AM",
    location: "Online", mode: "Online", fee: 99,
    registered: 578, capacity: 800, deadline: "2026-09-02", banner: "matrix",
    description: "A jeopardy-style capture-the-flag competition testing skills in web exploitation, cryptography, reverse engineering, and forensics.",
    rules: ["Teams of up to 3.", "No attacking the scoring infrastructure itself.", "Flag sharing across teams results in disqualification."],
    eligibility: "Open to all students with basic security fundamentals.",
    schedule: [{ time: "09:30 AM", title: "Briefing & Rules" }, { time: "10:00 AM", title: "CTF Opens" }, { time: "06:00 PM", title: "CTF Closes & Scoreboard Freeze" }],
    prizes: ["₹30,000 — Top Team", "Swag kits for top 10"],
    speakers: [],
    faqs: [{ q: "What platform is used?", a: "A custom scoring portal, link shared 1 hour before start." }],
    teamEvent: true,
  },
  {
    id: "ev5", name: "Web Development Bootcamp", organizer: "CodeForge Academy",
    category: "Bootcamp", date: "2026-09-15", endDate: "2026-09-17", time: "10:00 AM",
    location: "Tech Park Auditorium, Pune", mode: "Offline", fee: 299,
    registered: 210, capacity: 250, deadline: "2026-09-10", banner: "circuit",
    description: "A 3-day intensive bootcamp covering modern frontend and backend fundamentals, ending with a mini-project deployment.",
    rules: ["Basic HTML/CSS knowledge recommended.", "Attendance required on all 3 days for certificate eligibility."],
    eligibility: "Beginners to intermediate developers.",
    schedule: [{ time: "Day 1", title: "Frontend Foundations" }, { time: "Day 2", title: "Backend & APIs" }, { time: "Day 3", title: "Deploy Your Project" }],
    prizes: [],
    speakers: [{ name: "Rohan Kapoor", role: "Instructor, CodeForge" }],
    faqs: [{ q: "Do I need my own laptop?", a: "Yes, please bring a laptop with Node.js installed." }],
    teamEvent: false,
  },
  {
    id: "ev6", name: "Startup Pitch Competition", organizer: "Founders Guild",
    category: "Competition", date: "2026-10-02", endDate: "2026-10-02", time: "01:00 PM",
    location: "Grand Ballroom, Mumbai", mode: "Offline", fee: 0,
    registered: 96, capacity: 150, deadline: "2026-09-25", banner: "spectrum",
    description: "Student and early-stage founders pitch to a panel of VCs and angel investors for funding, mentorship, and incubation offers.",
    rules: ["Pitch deck limited to 10 slides.", "5 minutes pitch + 5 minutes Q&A.", "One founder or team per pitch slot."],
    eligibility: "Early-stage founders with a working prototype or MVP.",
    schedule: [{ time: "01:00 PM", title: "Registration & Deck Submission Check" }, { time: "02:00 PM", title: "Pitches Begin" }, { time: "05:30 PM", title: "Judges Deliberate" }, { time: "06:00 PM", title: "Results" }],
    prizes: ["₹5,00,000 seed offer — Winner", "Incubation slot — Runner-up"],
    speakers: [{ name: "Vikram Seth", role: "Partner, Meridian Capital" }],
    faqs: [{ q: "Do I need a company registered?", a: "No, pre-registration ideas with a prototype are welcome." }],
    teamEvent: true,
  },
];

const REGISTRATIONS = [
  { id: "REG-88213", eventId: "ev1", name: "Aarav Mehta", email: "aarav.mehta@vitcollege.edu", college: "VIT University", team: "Byte Ninjas", status: "Approved", payment: "Paid", attendance: "Not Checked-in", date: "2026-08-02" },
  { id: "REG-88214", eventId: "ev1", name: "Sneha Kulkarni", email: "sneha.k@nitk.edu", college: "NIT Karnataka", team: "Byte Ninjas", status: "Approved", payment: "Paid", attendance: "Checked-in", date: "2026-08-02" },
  { id: "REG-88215", eventId: "ev1", name: "Rahul Verma", email: "rahul.v@bits-pilani.ac.in", college: "BITS Pilani", team: "Quantum Leap", status: "Pending", payment: "Unpaid", attendance: "Not Checked-in", date: "2026-08-05" },
  { id: "REG-88216", eventId: "ev3", name: "Ishita Sharma", email: "ishita.s@du.ac.in", college: "Delhi University", team: "-", status: "Approved", payment: "Paid", attendance: "Checked-in", date: "2026-07-28" },
  { id: "REG-88217", eventId: "ev4", name: "Karan Joshi", email: "karan.j@iiit.ac.in", college: "IIIT Hyderabad", team: "Null Pointers", status: "Approved", payment: "Paid", attendance: "Not Checked-in", date: "2026-08-10" },
  { id: "REG-88218", eventId: "ev2", name: "Meera Pillai", email: "meera.p@amrita.edu", college: "Amrita University", team: "-", status: "Approved", payment: "Free", attendance: "Not Checked-in", date: "2026-08-01" },
  { id: "REG-88219", eventId: "ev1", name: "Yash Trivedi", email: "yash.t@mit.edu.in", college: "MIT-WPU", team: "Quantum Leap", status: "Rejected", payment: "Refunded", attendance: "Not Checked-in", date: "2026-08-06" },
];

const REG_TREND = [
  { month: "Mar", registrations: 320 }, { month: "Apr", registrations: 540 },
  { month: "May", registrations: 610 }, { month: "Jun", registrations: 890 },
  { month: "Jul", registrations: 1240 }, { month: "Aug", registrations: 1680 },
];

const EVENT_WISE = EVENTS.map(e => ({ name: e.name.split(" ").slice(0, 2).join(" "), registrations: e.registered }));

const REVENUE_TREND = [
  { month: "Mar", revenue: 42000 }, { month: "Apr", revenue: 68000 },
  { month: "May", revenue: 91000 }, { month: "Jun", revenue: 134000 },
  { month: "Jul", revenue: 178000 }, { month: "Aug", revenue: 246000 },
];

const DEMOGRAPHICS = [
  { name: "Undergrad", value: 62 }, { name: "Postgrad", value: 21 },
  { name: "Working Professional", value: 12 }, { name: "Other", value: 5 },
];
const DEMO_COLORS = [COLORS.blue, COLORS.violet, COLORS.magenta, "#5B6584"];

const ATTENDANCE_SPLIT = [
  { name: "Checked-in", value: 68 }, { name: "No-show", value: 32 },
];

const NOTIFICATIONS = [
  { id: 1, title: "Registration confirmed", body: "You're in for PRISMTECH Hackathon 2026.", time: "2h ago", type: "success", unread: true },
  { id: 2, title: "Payment received", body: "₹499 payment confirmed for PRISMTECH Hackathon 2026.", time: "2h ago", type: "success", unread: true },
  { id: 3, title: "Event reminder", body: "Women in Technology Workshop starts in 3 days.", time: "1d ago", type: "info", unread: true },
  { id: 4, title: "Registration deadline approaching", body: "Cyber Security Challenge closes registrations in 48 hours.", time: "2d ago", type: "warning", unread: false },
  { id: 5, title: "Certificate available", body: "Your certificate for Web Development Bootcamp is ready.", time: "4d ago", type: "success", unread: false },
];

const MY_REGISTRATIONS = [
  { regId: "REG-88213", eventId: "ev1", status: "Approved", payment: "Paid" },
  { regId: "REG-99021", eventId: "ev3", status: "Approved", payment: "Paid" },
  { regId: "REG-99022", eventId: "ev5", status: "Completed", payment: "Paid" },
];

const CERTIFICATES = [
  { id: "CERT-1123", event: "Web Development Bootcamp", date: "2026-06-18", type: "Participation" },
  { id: "CERT-1098", event: "AI Innovation Summit 2025", date: "2025-11-04", type: "Attendance" },
];

/* ============================== SHARED UI PRIMITIVES ============================== */

function GlassCard({ children, className = "", hover = false, style = {} }) {
  return (
    <div
      className={`rounded-2xl border ${className}`}
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
        borderColor: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(16px)",
        transition: "all .25s ease",
        ...style,
      }}
      onMouseEnter={hover ? (e) => { e.currentTarget.style.borderColor = "rgba(157,92,255,0.4)"; e.currentTarget.style.transform = "translateY(-3px)"; } : undefined}
      onMouseLeave={hover ? (e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; } : undefined}
    >
      {children}
    </div>
  );
}

function Badge({ children, tone = "default" }) {
  const tones = {
    default: { bg: "rgba(255,255,255,0.08)", color: "#C7CBDE", border: "rgba(255,255,255,0.1)" },
    blue: { bg: "rgba(78,127,255,0.14)", color: "#8FADFF", border: "rgba(78,127,255,0.3)" },
    violet: { bg: "rgba(157,92,255,0.14)", color: "#C4A3FF", border: "rgba(157,92,255,0.3)" },
    success: { bg: "rgba(61,220,151,0.13)", color: "#5FE8B2", border: "rgba(61,220,151,0.3)" },
    warning: { bg: "rgba(255,184,77,0.13)", color: "#FFC876", border: "rgba(255,184,77,0.3)" },
    danger: { bg: "rgba(255,92,122,0.13)", color: "#FF8FA6", border: "rgba(255,92,122,0.3)" },
  };
  const t = tones[tone] || tones.default;
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}`, fontFamily: "Inter, sans-serif" }}>
      {children}
    </span>
  );
}

function PrimaryButton({ children, onClick, className = "", icon: Icon, type = "button", disabled }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      style={{
        background: "linear-gradient(105deg, #4E7FFF 0%, #9D5CFF 100%)",
        boxShadow: "0 8px 24px -8px rgba(93,92,255,0.55)",
        fontFamily: "Inter, sans-serif",
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.boxShadow = "0 10px 30px -6px rgba(157,92,255,0.75)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 8px 24px -8px rgba(93,92,255,0.55)"; }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className = "", icon: Icon }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all border ${className}`}
      style={{ borderColor: "rgba(255,255,255,0.14)", color: "#E7E9F5", background: "rgba(255,255,255,0.03)", fontFamily: "Inter, sans-serif" }}
      onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}

function IconTile({ icon: Icon, tone = "blue" }) {
  const grad = tone === "violet" ? "linear-gradient(135deg,#9D5CFF,#FF5CA8)" : tone === "magenta" ? "linear-gradient(135deg,#FF5CA8,#9D5CFF)" : "linear-gradient(135deg,#4E7FFF,#9D5CFF)";
  return (
    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: grad, boxShadow: "0 6px 18px -6px rgba(93,92,255,0.6)" }}>
      <Icon size={20} color="#fff" strokeWidth={2} />
    </div>
  );
}

function PrismLogo({ size = 28 }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path d="M20 4 L34 32 L6 32 Z" fill="url(#prismGradLogo)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <line x1="2" y1="20" x2="16" y2="20" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="15" x2="38" y2="8" stroke="#4E7FFF" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="20" x2="38" y2="20" stroke="#9D5CFF" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="25" x2="38" y2="32" stroke="#FF5CA8" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="prismGradLogo" x1="6" y1="4" x2="34" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4E7FFF" />
            <stop offset="1" stopColor="#9D5CFF" />
          </linearGradient>
        </defs>
      </svg>
      <span style={{ fontFamily: "Space Grotesk, sans-serif" }} className="text-lg font-semibold tracking-tight text-white">Prism <span style={{ background: "linear-gradient(90deg,#4E7FFF,#FF5CA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI</span></span>
    </div>
  );
}

function BeamDivider() {
  return (
    <div className="flex items-center gap-1 h-1 w-16 mb-4">
      <div className="h-1 flex-1 rounded-full" style={{ background: "linear-gradient(90deg,#4E7FFF,#9D5CFF,#FF5CA8)" }} />
    </div>
  );
}

function EventBanner({ variant, className = "" }) {
  const variants = {
    spectrum: "linear-gradient(135deg,#1a1d3a 0%,#4E7FFF 55%,#FF5CA8 100%)",
    nebula: "linear-gradient(135deg,#0f1330 0%,#5B3FBF 50%,#9D5CFF 100%)",
    aurora: "linear-gradient(135deg,#0c1f2e 0%,#1f8a8a 45%,#4E7FFF 100%)",
    matrix: "linear-gradient(135deg,#0a1a12 0%,#136147 45%,#3DDC97 100%)",
    circuit: "linear-gradient(135deg,#1a1230 0%,#7A3FBF 50%,#FF5CA8 100%)",
  };
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: variants[variant] || variants.spectrum }}>
      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 200 100" preserveAspectRatio="none">
        <polygon points="70,10 100,90 40,90" fill="rgba(255,255,255,0.15)" />
        <line x1="0" y1="50" x2="70" y2="50" stroke="white" strokeWidth="1" />
        <line x1="100" y1="30" x2="200" y2="10" stroke="white" strokeWidth="0.6" />
        <line x1="100" y1="50" x2="200" y2="50" stroke="white" strokeWidth="0.6" />
        <line x1="100" y1="70" x2="200" y2="90" stroke="white" strokeWidth="0.6" />
      </svg>
    </div>
  );
}

function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <Icon size={26} className="text-[#7B82A6]" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h3>
      <p className="text-sm text-[#8A90AC] max-w-xs mb-5">{subtitle}</p>
      {action}
    </div>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  const toneMap = { success: { Icon: CheckCircle2, color: COLORS.success }, error: { Icon: XCircle, color: COLORS.danger }, info: { Icon: AlertCircle, color: COLORS.blue } };
  const { Icon, color } = toneMap[toast.type] || toneMap.info;
  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-[fadein_.2s_ease]">
      <GlassCard className="px-4 py-3 flex items-center gap-3 shadow-2xl" style={{ minWidth: 280 }}>
        <Icon size={18} color={color} />
        <span className="text-sm text-white font-medium">{toast.msg}</span>
      </GlassCard>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="block">
      {label && <span className="block text-xs font-medium text-[#9096AC] mb-1.5">{label}</span>}
      <input
        {...props}
        className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-all placeholder:text-[#565C79]"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
        onFocus={(e) => { e.target.style.borderColor = "#9D5CFF"; e.target.style.background = "rgba(255,255,255,0.06)"; }}
        onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.background = "rgba(255,255,255,0.04)"; }}
      />
    </label>
  );
}

function Select({ label, options, ...props }) {
  return (
    <label className="block">
      {label && <span className="block text-xs font-medium text-[#9096AC] mb-1.5">{label}</span>}
      <select
        {...props}
        className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none transition-all appearance-none"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        {options.map((o) => <option key={o} value={o} style={{ background: "#12131F" }}>{o}</option>)}
      </select>
    </label>
  );
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
function fmtMoney(n) {
  return n === 0 ? "Free" : `₹${n.toLocaleString("en-IN")}`;
}

/* ============================== NAVBAR ============================== */
function Navbar({ go, active, notifCount }) {
  const [open, setOpen] = useState(false);
  const links = [
    { key: "landing", label: "Home" },
    { key: "events", label: "Events" },
    { key: "features", label: "Features" },
    { key: "about", label: "About" },
    { key: "contact", label: "Contact" },
  ];
  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: "rgba(10,11,20,0.72)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <button onClick={() => go("landing")}><PrismLogo /></button>
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <button key={l.key} onClick={() => go(l.key === "landing" || l.key === "events" ? l.key : "landing")}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
              style={{ color: active === l.key ? "#fff" : "#9096AC" }}
              onMouseEnter={(e) => e.currentTarget.style.color = "#fff"} onMouseLeave={(e) => e.currentTarget.style.color = active === l.key ? "#fff" : "#9096AC"}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <button onClick={() => go("dashboard")} className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Bell size={18} className="text-[#C7CBDE]" />
            {notifCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: COLORS.magenta }} />}
          </button>
          <GhostButton onClick={() => go("login")}>Login</GhostButton>
          <PrimaryButton onClick={() => go("organizer")} icon={PlusCircle}>Create Event</PrimaryButton>
        </div>
        <button className="lg:hidden text-white" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      {open && (
        <div className="lg:hidden px-5 pb-5 flex flex-col gap-1" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          {links.map((l) => (
            <button key={l.key} onClick={() => { go(l.key === "landing" || l.key === "events" ? l.key : "landing"); setOpen(false); }} className="text-left px-3 py-2.5 text-sm text-[#C7CBDE] rounded-lg hover:bg-white/5">{l.label}</button>
          ))}
          <div className="flex gap-2 mt-2">
            <GhostButton onClick={() => go("login")} className="flex-1">Login</GhostButton>
            <PrimaryButton onClick={() => go("organizer")} className="flex-1">Create Event</PrimaryButton>
          </div>
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <PrismLogo />
          <p className="text-sm text-[#8A90AC] mt-4 max-w-xs">One platform. Every event. Prism AI helps colleges and organizations run registrations that don't feel like spreadsheets.</p>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-[#8A90AC]"><li>Events</li><li>Organizer Tools</li><li>Analytics</li><li>Certificates</li></ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-[#8A90AC]"><li>About</li><li>Contact</li><li>Careers</li><li>Privacy</li></ul>
        </div>
      </div>
      <div className="text-center text-xs text-[#565C79] pb-8">© 2026 Prism AI. All rights reserved.</div>
    </footer>
  );
}

/* ============================== LANDING PAGE ============================== */
function Landing({ go }) {
  const stats = [
    { label: "Events Hosted", value: "500+", icon: Calendar },
    { label: "Participants", value: "25K+", icon: Users },
    { label: "Organizations", value: "100+", icon: Building2 },
    { label: "Registration Success", value: "98%", icon: TrendingUp },
  ];
  const features = [
    { icon: Ticket, title: "Smart Event Registration", desc: "Multi-step forms with custom fields that adapt to your event type — individual or team." },
    { icon: Users, title: "Automated Participant Management", desc: "Approve, filter, and manage thousands of registrants from a single searchable table." },
    { icon: QrCode, title: "QR Code Check-in", desc: "Scan participants in seconds with duplicate-check-in protection built in." },
    { icon: BarChart3, title: "Real-time Analytics", desc: "Track registrations, revenue, and attendance as they happen, not after the event." },
    { icon: Layers, title: "Team Management", desc: "Team formation, member invites, and roster tracking for hackathons and competitions." },
    { icon: Award, title: "Certificate Generation", desc: "Auto-generate and email certificates the moment attendance is confirmed." },
    { icon: CreditCard, title: "Payment Management", desc: "Collect fees, apply coupons, and reconcile revenue without leaving the dashboard." },
    { icon: Sparkles, title: "AI-powered Event Insights", desc: "Prism AI reads your registration data and tells you what to fix before it's too late." },
  ];
  const steps = [
    { n: "01", title: "Create Event", desc: "Set up details, dates, fees, and custom questions in minutes." },
    { n: "02", title: "Publish Registration", desc: "Share a live registration page with your audience instantly." },
    { n: "03", title: "Manage Participants", desc: "Approve, track payments, and organize teams as registrations roll in." },
    { n: "04", title: "Analyze & Conclude", desc: "Check in attendees, issue certificates, and review performance." },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full opacity-20 blur-[120px]" style={{ background: COLORS.blue }} />
        <div className="absolute -top-20 right-0 w-[420px] h-[420px] rounded-full opacity-20 blur-[120px]" style={{ background: COLORS.magenta }} />
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-2 gap-14 items-center relative">
          <div>
            <Badge tone="violet">✦ Now with AI Event Assistant</Badge>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold text-white tracking-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Manage Events. Simplify Registration. <span style={{ background: "linear-gradient(90deg,#4E7FFF,#9D5CFF,#FF5CA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Amplify Impact.</span>
            </h1>
            <p className="mt-5 text-base text-[#9096AC] max-w-lg leading-relaxed">
              Prism AI is an intelligent event registration and management platform that helps organizations create events, manage participants, track registrations, and analyze event performance — all from one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton onClick={() => go("events")} icon={ArrowRight}>Explore Events</PrimaryButton>
              <GhostButton onClick={() => go("organizer")} icon={PlusCircle}>Create an Event</GhostButton>
            </div>
            <div className="mt-10 flex items-center gap-6 flex-wrap">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label}><div className="text-2xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</div><div className="text-xs text-[#8A90AC]">{s.label}</div></div>
              ))}
            </div>
          </div>
          <div className="relative">
            <GlassCard className="p-5 shadow-2xl" style={{ transform: "rotate(1.5deg)" }}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-white">Organizer Overview</span>
                <Badge tone="success">Live</Badge>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl p-3" style={{ background: "rgba(78,127,255,0.1)" }}>
                  <div className="text-xs text-[#9096AC] mb-1">Registrations</div>
                  <div className="text-xl font-bold text-white">4,892</div>
                  <div className="text-xs mt-1" style={{ color: COLORS.success }}>▲ 18.2%</div>
                </div>
                <div className="rounded-xl p-3" style={{ background: "rgba(157,92,255,0.1)" }}>
                  <div className="text-xs text-[#9096AC] mb-1">Revenue</div>
                  <div className="text-xl font-bold text-white">₹2.4L</div>
                  <div className="text-xs mt-1" style={{ color: COLORS.success }}>▲ 24.6%</div>
                </div>
              </div>
              <div style={{ height: 120 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REG_TREND}>
                    <defs>
                      <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#9D5CFF" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#9D5CFF" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="registrations" stroke="#9D5CFF" strokeWidth={2} fill="url(#heroGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center gap-2 mt-3 text-xs text-[#8A90AC]"><CalendarClock size={13} /> PRISMTECH Hackathon closes in 3 days</div>
            </GlassCard>
            <GlassCard className="absolute -bottom-6 -left-8 p-3 hidden sm:flex items-center gap-2 shadow-xl">
              <IconTile icon={QrCode} tone="magenta" />
              <div><div className="text-xs text-[#8A90AC]">Checked-in</div><div className="text-sm font-semibold text-white">1,204 today</div></div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 -mt-4 lg:mt-4">
        <GlassCard className="p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <IconTile icon={s.icon} />
              <div><div className="text-xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</div><div className="text-xs text-[#8A90AC]">{s.label}</div></div>
            </div>
          ))}
        </GlassCard>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
        <BeamDivider />
        <h2 className="text-3xl font-semibold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Everything an organizer needs</h2>
        <p className="text-[#8A90AC] mb-10 max-w-xl">From the first registration to the last certificate, Prism AI keeps the whole event in one view.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <GlassCard key={f.title} hover className="p-5">
              <IconTile icon={f.icon} tone={features.indexOf(f) % 2 === 0 ? "blue" : "violet"} />
              <h3 className="text-white font-semibold mt-4 mb-1.5 text-sm">{f.title}</h3>
              <p className="text-xs text-[#8A90AC] leading-relaxed">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <BeamDivider />
        <h2 className="text-3xl font-semibold text-white mb-10" style={{ fontFamily: "Space Grotesk, sans-serif" }}>How it works</h2>
        <div className="grid md:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <GlassCard className="p-5 h-full">
                <span className="text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif", background: "linear-gradient(90deg,#4E7FFF,#FF5CA8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.n}</span>
                <h3 className="text-white font-semibold mt-2 mb-1.5">{s.title}</h3>
                <p className="text-xs text-[#8A90AC]">{s.desc}</p>
              </GlassCard>
              {i < steps.length - 1 && <ChevronRight className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-[#4E5578] z-10" size={18} />}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
        <GlassCard className="p-10 lg:p-14 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(78,127,255,0.12), rgba(255,92,168,0.12))" }}>
          <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Ready to transform your next event?</h2>
          <p className="text-[#B7BBD4] mb-7 max-w-lg mx-auto">Set up registration, manage participants, and check attendees in — all before your morning coffee gets cold.</p>
          <PrimaryButton onClick={() => go("organizer")} icon={Sparkles} className="mx-auto">Create Your Event</PrimaryButton>
        </GlassCard>
      </section>
      <Footer />
    </div>
  );
}

/* ============================== EVENTS PAGE ============================== */
function EventsPage({ openEvent }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState("All");
  const [price, setPrice] = useState("All");
  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      if (search && !e.name.toLowerCase().includes(search.toLowerCase()) && !e.organizer.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== "All" && e.category !== category) return false;
      if (mode !== "All" && e.mode !== mode) return false;
      if (price === "Free" && e.fee !== 0) return false;
      if (price === "Paid" && e.fee === 0) return false;
      return true;
    });
  }, [search, category, mode, price]);

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Discover Events</h1>
        <p className="text-[#8A90AC]">Hackathons, workshops, and competitions happening across campuses right now.</p>
      </div>

      <GlassCard className="p-4 mb-8">
        <div className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 mb-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Search size={16} className="text-[#8A90AC]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search events, organizers..." className="bg-transparent outline-none text-sm text-white placeholder:text-[#565C79] w-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)} options={["All", ...CATEGORIES]} />
          <Select label="Mode" value={mode} onChange={(e) => setMode(e.target.value)} options={["All", "Online", "Offline"]} />
          <Select label="Price" value={price} onChange={(e) => setPrice(e.target.value)} options={["All", "Free", "Paid"]} />
          <Select label="Date" options={["All Dates", "This Week", "This Month", "Next 3 Months"]} />
        </div>
      </GlassCard>

      <div className="flex items-center justify-between mb-5">
        <span className="text-sm text-[#8A90AC]">{filtered.length} events found</span>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Search} title="No events match your filters" subtitle="Try widening your search or clearing a filter to see more events." action={<GhostButton onClick={() => { setSearch(""); setCategory("All"); setMode("All"); setPrice("All"); }}>Clear filters</GhostButton>} />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((e) => (
            <GlassCard key={e.id} hover className="overflow-hidden flex flex-col">
              <EventBanner variant={e.banner} className="h-36 w-full flex items-end p-4">
                <Badge tone={e.mode === "Online" ? "blue" : "violet"}>{e.mode}</Badge>
              </EventBanner>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge>{e.category}</Badge>
                  {e.fee === 0 && <Badge tone="success">Free</Badge>}
                </div>
                <h3 className="text-white font-semibold mb-1 leading-snug">{e.name}</h3>
                <p className="text-xs text-[#8A90AC] mb-3">by {e.organizer}</p>
                <div className="space-y-1.5 text-xs text-[#9096AC] mb-4">
                  <div className="flex items-center gap-1.5"><Calendar size={13} /> {fmtDate(e.date)} · {e.time}</div>
                  <div className="flex items-center gap-1.5"><MapPin size={13} /> {e.location}</div>
                  <div className="flex items-center gap-1.5"><Users size={13} /> {e.registered.toLocaleString()} registered · Closes {fmtDate(e.deadline)}</div>
                </div>
                <div className="mt-auto pt-3 flex items-center justify-between" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                  <span className="text-sm font-semibold text-white">{fmtMoney(e.fee)}</span>
                  <div className="flex gap-2">
                    <GhostButton onClick={() => openEvent(e.id)} className="!px-3 !py-1.5 text-xs">Details</GhostButton>
                    <PrimaryButton onClick={() => openEvent(e.id, true)} className="!px-3 !py-1.5 text-xs">Register</PrimaryButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================== EVENT DETAILS PAGE ============================== */
function EventDetails({ event, go, register }) {
  const [tab, setTab] = useState("about");
  if (!event) return null;
  const pct = Math.round((event.registered / event.capacity) * 100);
  const tabs = [
    { key: "about", label: "About" }, { key: "rules", label: "Rules & Eligibility" },
    { key: "schedule", label: "Schedule" }, { key: "prizes", label: "Prizes & Speakers" }, { key: "faq", label: "FAQs" },
  ];
  return (
    <div className="pb-24">
      <EventBanner variant={event.banner} className="h-64 lg:h-80 w-full flex items-end">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-8 w-full">
          <button onClick={() => go("events")} className="flex items-center gap-1 text-xs text-white/80 mb-3 hover:text-white"><ChevronLeft size={14} /> Back to Events</button>
          <div className="flex items-center gap-2 mb-3"><Badge tone="blue">{event.category}</Badge><Badge tone={event.mode === "Online" ? "success" : "violet"}>{event.mode}</Badge></div>
          <h1 className="text-2xl lg:text-4xl font-semibold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{event.name}</h1>
          <p className="text-white/70 text-sm mt-1">Organized by {event.organizer}</p>
        </div>
      </EventBanner>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)} className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors" style={{ background: tab === t.key ? "rgba(157,92,255,0.15)" : "transparent", color: tab === t.key ? "#C4A3FF" : "#8A90AC", border: tab === t.key ? "1px solid rgba(157,92,255,0.3)" : "1px solid transparent" }}>{t.label}</button>
            ))}
          </div>

          {tab === "about" && (
            <GlassCard className="p-6">
              <h3 className="text-white font-semibold mb-3">About this event</h3>
              <p className="text-sm text-[#B0B5CC] leading-relaxed">{event.description}</p>
            </GlassCard>
          )}
          {tab === "rules" && (
            <div className="space-y-5">
              <GlassCard className="p-6">
                <h3 className="text-white font-semibold mb-3">Rules & Guidelines</h3>
                <ul className="space-y-2">{event.rules.map((r, i) => <li key={i} className="flex gap-2 text-sm text-[#B0B5CC]"><Check size={15} className="mt-0.5 shrink-0" style={{ color: COLORS.success }} />{r}</li>)}</ul>
              </GlassCard>
              <GlassCard className="p-6">
                <h3 className="text-white font-semibold mb-3">Eligibility</h3>
                <p className="text-sm text-[#B0B5CC]">{event.eligibility}</p>
              </GlassCard>
            </div>
          )}
          {tab === "schedule" && (
            <GlassCard className="p-6">
              <h3 className="text-white font-semibold mb-4">Schedule & Timeline</h3>
              <div className="space-y-4">
                {event.schedule.map((s, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS.violet }} />
                      {i < event.schedule.length - 1 && <div className="w-px flex-1 my-1" style={{ background: "rgba(255,255,255,0.12)" }} />}
                    </div>
                    <div className="pb-4"><div className="text-xs font-mono text-[#8A90AC]">{s.time}</div><div className="text-sm text-white font-medium">{s.title}</div></div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
          {tab === "prizes" && (
            <div className="space-y-5">
              <GlassCard className="p-6">
                <h3 className="text-white font-semibold mb-3">Prizes</h3>
                {event.prizes.length ? <ul className="space-y-2">{event.prizes.map((p, i) => <li key={i} className="flex gap-2 text-sm text-[#B0B5CC]"><Award size={15} className="mt-0.5 shrink-0" style={{ color: COLORS.warning }} />{p}</li>)}</ul> : <p className="text-sm text-[#8A90AC]">No monetary prizes for this event.</p>}
              </GlassCard>
              <GlassCard className="p-6">
                <h3 className="text-white font-semibold mb-3">Speakers & Judges</h3>
                {event.speakers.length ? <div className="grid sm:grid-cols-2 gap-3">{event.speakers.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ background: "linear-gradient(135deg,#4E7FFF,#FF5CA8)" }}>{s.name[0]}</div>
                    <div><div className="text-sm text-white font-medium">{s.name}</div><div className="text-xs text-[#8A90AC]">{s.role}</div></div>
                  </div>
                ))}</div> : <p className="text-sm text-[#8A90AC]">To be announced.</p>}
              </GlassCard>
            </div>
          )}
          {tab === "faq" && (
            <GlassCard className="p-6">
              <h3 className="text-white font-semibold mb-4">Frequently Asked Questions</h3>
              <div className="space-y-4">{event.faqs.map((f, i) => (
                <div key={i} className="pb-4" style={{ borderBottom: i < event.faqs.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                  <div className="text-sm text-white font-medium mb-1">{f.q}</div>
                  <div className="text-sm text-[#8A90AC]">{f.a}</div>
                </div>
              ))}</div>
            </GlassCard>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <GlassCard className="p-6 sticky top-24">
            <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{fmtMoney(event.fee)}</div>
            <div className="text-xs text-[#8A90AC] mb-5">Registration fee {event.teamEvent && "· per team"}</div>
            <div className="space-y-3 text-sm mb-5">
              <div className="flex items-center gap-2 text-[#B0B5CC]"><Calendar size={15} className="text-[#7B82A6]" /> {fmtDate(event.date)}{event.date !== event.endDate ? ` – ${fmtDate(event.endDate)}` : ""}</div>
              <div className="flex items-center gap-2 text-[#B0B5CC]"><Clock size={15} className="text-[#7B82A6]" /> {event.time}</div>
              <div className="flex items-center gap-2 text-[#B0B5CC]"><MapPin size={15} className="text-[#7B82A6]" /> {event.location}</div>
              <div className="flex items-center gap-2 text-[#B0B5CC]"><CalendarClock size={15} className="text-[#7B82A6]" /> Deadline: {fmtDate(event.deadline)}</div>
            </div>
            <div className="mb-5">
              <div className="flex justify-between text-xs text-[#8A90AC] mb-1.5"><span>{event.registered.toLocaleString()} / {event.capacity.toLocaleString()} seats filled</span><span>{pct}%</span></div>
              <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(255,255,255,0.08)" }}><div className="h-1.5 rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#4E7FFF,#FF5CA8)" }} /></div>
            </div>
            <PrimaryButton onClick={() => register(event.id)} className="w-full">Register Now</PrimaryButton>
          </GlassCard>
        </div>
      </div>

      {/* Sticky mobile register bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 z-40" style={{ background: "rgba(10,11,20,0.9)", backdropFilter: "blur(12px)", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center justify-between gap-4">
          <div><div className="text-white font-bold">{fmtMoney(event.fee)}</div><div className="text-xs text-[#8A90AC]">{event.registered} registered</div></div>
          <PrimaryButton onClick={() => register(event.id)} className="flex-1">Register Now</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

/* ============================== REGISTRATION FLOW ============================== */
function RegistrationFlow({ event, go, notify }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", college: "", course: "", year: "", city: "",
    participation: event?.teamEvent ? "Team" : "Individual", teamName: "", teamSize: "2",
    experience: "Beginner", github: "", linkedin: "", project: "",
    dietary: "", tshirt: "M", heard: "Social Media",
    coupon: "", couponApplied: false,
  });
  const [registrationId] = useState(() => `REG-${Math.floor(10000 + Math.random() * 89999)}`);

  if (!event) return null;
  const steps = ["Personal Details", "Event Details", "Additional Info", "Payment", "Confirmation"];
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const applyCoupon = () => {
    if (form.coupon.trim().toUpperCase() === "PRISM10") {
      update("couponApplied", true);
      notify("success", "Coupon applied — 10% off");
    } else {
      notify("error", "Invalid coupon code");
    }
  };

  const finalFee = form.couponApplied ? Math.round(event.fee * 0.9) : event.fee;

  const handleNext = () => {
    if (step === 4) {
      setSubmitting(true);
      setTimeout(() => { setSubmitting(false); setStep(5); }, 1100);
    } else setStep((s) => Math.min(5, s + 1));
  };

  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-8 py-12">
      <button onClick={() => go("eventDetails")} className="flex items-center gap-1 text-xs text-[#8A90AC] mb-6 hover:text-white"><ChevronLeft size={14} /> Back to {event.name}</button>

      {/* Stepper */}
      {step <= 5 && (
        <div className="flex items-center mb-10 overflow-x-auto">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all" style={{
                  background: step > i + 1 ? "linear-gradient(135deg,#4E7FFF,#9D5CFF)" : step === i + 1 ? "rgba(157,92,255,0.2)" : "rgba(255,255,255,0.05)",
                  color: step >= i + 1 ? "#fff" : "#565C79",
                  border: step === i + 1 ? "1.5px solid #9D5CFF" : "1.5px solid transparent",
                }}>
                  {step > i + 1 ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-[10px] text-[#8A90AC] hidden sm:block w-20 text-center">{s}</span>
              </div>
              {i < steps.length - 1 && <div className="w-8 sm:w-16 h-px mx-1" style={{ background: step > i + 1 ? COLORS.violet : "rgba(255,255,255,0.1)" }} />}
            </div>
          ))}
        </div>
      )}

      <GlassCard className="p-6 lg:p-8">
        {step === 1 && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-1">Personal Details</h2>
            <p className="text-xs text-[#8A90AC] mb-6">Tell us who's registering.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full Name" placeholder="Aarav Mehta" value={form.name} onChange={(e) => update("name", e.target.value)} />
              <Input label="Email" type="email" placeholder="you@college.edu" value={form.email} onChange={(e) => update("email", e.target.value)} />
              <Input label="Phone Number" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
              <Input label="College / Organization" placeholder="VIT University" value={form.college} onChange={(e) => update("college", e.target.value)} />
              <Input label="Course" placeholder="B.Tech CSE" value={form.course} onChange={(e) => update("course", e.target.value)} />
              <Select label="Year" value={form.year} onChange={(e) => update("year", e.target.value)} options={["", "1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate"]} />
              <Input label="City" placeholder="Hyderabad" value={form.city} onChange={(e) => update("city", e.target.value)} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-1">Event Details</h2>
            <p className="text-xs text-[#8A90AC] mb-6">{event.teamEvent ? "This is a team event — tell us about your squad." : "A few details about your participation."}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select label="Participation Type" value={form.participation} onChange={(e) => update("participation", e.target.value)} options={event.teamEvent ? ["Team"] : ["Individual"]} />
              {form.participation === "Team" && (
                <>
                  <Input label="Team Name" placeholder="Byte Ninjas" value={form.teamName} onChange={(e) => update("teamName", e.target.value)} />
                  <Select label="Team Size" value={form.teamSize} onChange={(e) => update("teamSize", e.target.value)} options={["2", "3", "4"]} />
                </>
              )}
              <Select label="Experience Level" value={form.experience} onChange={(e) => update("experience", e.target.value)} options={["Beginner", "Intermediate", "Advanced"]} />
              <Input label="GitHub Profile" placeholder="github.com/username" value={form.github} onChange={(e) => update("github", e.target.value)} />
              <Input label="LinkedIn Profile" placeholder="linkedin.com/in/username" value={form.linkedin} onChange={(e) => update("linkedin", e.target.value)} />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-[#9096AC] mb-1.5">Project Information (optional)</label>
              <textarea rows={3} placeholder="Briefly describe what you plan to build..." value={form.project} onChange={(e) => update("project", e.target.value)} className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-1">Additional Information</h2>
            <p className="text-xs text-[#8A90AC] mb-6">A few custom questions from the organizer.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Dietary Restrictions (if any)" placeholder="e.g. Vegetarian" value={form.dietary} onChange={(e) => update("dietary", e.target.value)} />
              <Select label="T-Shirt Size" value={form.tshirt} onChange={(e) => update("tshirt", e.target.value)} options={["S", "M", "L", "XL", "XXL"]} />
              <Select label="How did you hear about this event?" value={form.heard} onChange={(e) => update("heard", e.target.value)} options={["Social Media", "College Notice", "Friend/Peer", "Email", "Other"]} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-white font-semibold text-lg mb-1">Payment</h2>
            <p className="text-xs text-[#8A90AC] mb-6">Review your order and complete payment.</p>
            <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex justify-between text-sm text-[#B0B5CC] mb-2"><span>Registration Fee</span><span>{fmtMoney(event.fee)}</span></div>
              {form.couponApplied && <div className="flex justify-between text-sm mb-2" style={{ color: COLORS.success }}><span>Coupon (PRISM10)</span><span>-{fmtMoney(event.fee - finalFee)}</span></div>}
              <div className="flex justify-between text-base font-semibold text-white pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}><span>Total</span><span>{fmtMoney(finalFee)}</span></div>
            </div>
            <div className="flex gap-2 mb-5">
              <Input label="Coupon / Discount Code" placeholder="Try PRISM10" value={form.coupon} onChange={(e) => update("coupon", e.target.value)} />
              <div className="flex items-end"><GhostButton onClick={applyCoupon}>Apply</GhostButton></div>
            </div>
            <div>
              <span className="block text-xs font-medium text-[#9096AC] mb-2">Payment Method</span>
              <div className="grid grid-cols-3 gap-3">
                {["UPI", "Card", "Net Banking"].map((m) => (
                  <label key={m} className="flex items-center gap-2 rounded-xl px-3 py-3 cursor-pointer text-sm text-[#C7CBDE]" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <input type="radio" name="pay" defaultChecked={m === "UPI"} /> {m}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#3DDC97,#4E7FFF)" }}>
              <CheckCircle2 size={30} color="#fff" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Registration Successful 🎉</h2>
            <p className="text-sm text-[#8A90AC] mb-8">You're all set for {event.name}. A confirmation has been sent to {form.email || "your email"}.</p>

            <div className="grid sm:grid-cols-2 gap-5 items-center max-w-md mx-auto text-left mb-8">
              <GlassCard className="p-5">
                <div className="text-xs text-[#8A90AC] mb-1">Registration ID</div>
                <div className="text-sm font-mono text-white mb-3">{registrationId}</div>
                <div className="text-xs text-[#8A90AC] mb-1">Event</div>
                <div className="text-sm text-white mb-3">{event.name}</div>
                <div className="text-xs text-[#8A90AC] mb-1">Date</div>
                <div className="text-sm text-white">{fmtDate(event.date)}, {event.time}</div>
              </GlassCard>
              <div className="flex flex-col items-center justify-center p-5 rounded-2xl" style={{ background: "#fff" }}>
                <QrCode size={110} color="#0A0B14" />
                <span className="text-[10px] text-[#0A0B14] mt-2 font-mono">{registrationId}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <GhostButton icon={Download}>Download Confirmation</GhostButton>
              <GhostButton icon={CalendarClock}>Add to Calendar</GhostButton>
              <PrimaryButton onClick={() => go("dashboard")} icon={LayoutDashboard}>Go to My Registrations</PrimaryButton>
            </div>
          </div>
        )}

        {step <= 4 && (
          <div className="flex justify-between mt-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <GhostButton onClick={() => setStep((s) => Math.max(1, s - 1))} icon={ChevronLeft} className={step === 1 ? "invisible" : ""}>Back</GhostButton>
            <PrimaryButton onClick={handleNext} disabled={submitting} icon={submitting ? Loader2 : (step === 4 ? CheckCircle2 : ChevronRight)}>
              {submitting ? "Processing..." : step === 4 ? "Confirm & Pay" : "Continue"}
            </PrimaryButton>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

/* ============================== AUTH PAGES ============================== */
function AuthPage({ mode, go, notify }) {
  const [role, setRole] = useState("Participant");
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-5 py-16">
      <div className="absolute -z-10" />
      <GlassCard className="p-8 w-full max-w-md">
        <div className="flex justify-center mb-6"><PrismLogo size={32} /></div>
        <h2 className="text-xl font-semibold text-white text-center mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{mode === "login" ? "Welcome back" : mode === "forgot" ? "Reset your password" : "Create your account"}</h2>
        <p className="text-xs text-[#8A90AC] text-center mb-6">{mode === "login" ? "Log in to manage your events and registrations." : mode === "forgot" ? "We'll email you a reset link." : "Join Prism AI in seconds."}</p>

        {mode !== "forgot" && (
          <div className="flex gap-2 mb-5 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
            {["Participant", "Organizer", "Admin"].map((r) => (
              <button key={r} onClick={() => setRole(r)} className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all" style={{ background: role === r ? "linear-gradient(105deg,#4E7FFF,#9D5CFF)" : "transparent", color: role === r ? "#fff" : "#8A90AC" }}>{r}</button>
            ))}
          </div>
        )}

        <div className="space-y-4">
          {mode === "signup" && <Input label="Full Name" placeholder="Aarav Mehta" />}
          <Input label="Email" type="email" placeholder="you@college.edu" />
          {mode !== "forgot" && <Input label="Password" type="password" placeholder="••••••••" />}
          {mode === "signup" && <Input label="Confirm Password" type="password" placeholder="••••••••" />}
        </div>

        {mode === "login" && <div className="flex justify-end mt-2"><button onClick={() => go("forgot")} className="text-xs text-[#9D5CFF] hover:underline">Forgot password?</button></div>}

        <PrimaryButton className="w-full mt-6" onClick={() => { notify("success", mode === "login" ? "Logged in successfully" : mode === "forgot" ? "Reset link sent" : "Account created — check your email to verify"); go(mode === "forgot" ? "login" : role === "Organizer" ? "organizer" : role === "Admin" ? "admin" : "dashboard"); }}>
          {mode === "login" ? "Log In" : mode === "forgot" ? "Send Reset Link" : "Sign Up"}
        </PrimaryButton>

        <p className="text-center text-xs text-[#8A90AC] mt-5">
          {mode === "login" ? <>New to Prism AI? <button onClick={() => go("signup")} className="text-[#9D5CFF] hover:underline">Create an account</button></> : mode === "signup" ? <>Already have an account? <button onClick={() => go("login")} className="text-[#9D5CFF] hover:underline">Log in</button></> : <>Remembered it? <button onClick={() => go("login")} className="text-[#9D5CFF] hover:underline">Back to login</button></>}
        </p>
      </GlassCard>
    </div>
  );
}

/* ============================== DASHBOARD SHELL (shared by participant/organizer/admin) ============================== */
function DashboardShell({ items, active, setActive, title, subtitle, roleLabel, roleTone, children, go }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 transform transition-transform lg:transform-none ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
        style={{ background: "rgba(13,14,24,0.95)", borderRight: "1px solid rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>
        <div className="p-5 flex items-center justify-between lg:justify-start gap-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <button onClick={() => go("landing")}><PrismLogo size={24} /></button>
          <button className="lg:hidden text-white" onClick={() => setMobileOpen(false)}><X size={18} /></button>
        </div>
        <div className="p-3">
          <Badge tone={roleTone}>{roleLabel}</Badge>
        </div>
        <nav className="px-3 space-y-1 overflow-y-auto" style={{ maxHeight: "calc(100vh - 160px)" }}>
          {items.map((it) => (
            <button key={it.key} onClick={() => { setActive(it.key); setMobileOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{ background: active === it.key ? "linear-gradient(105deg, rgba(78,127,255,0.18), rgba(157,92,255,0.18))" : "transparent", color: active === it.key ? "#fff" : "#9096AC", border: active === it.key ? "1px solid rgba(157,92,255,0.3)" : "1px solid transparent" }}>
              <it.icon size={16} /> {it.label}
            </button>
          ))}
        </nav>
        <div className="p-3 mt-2">
          <button onClick={() => go("landing")} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#9096AC] hover:bg-white/5 hover:text-white transition-colors"><LogOut size={16} /> Sign Out</button>
        </div>
      </aside>
      {mobileOpen && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Main */}
      <main className="flex-1 min-w-0">
        <div className="sticky top-0 z-20 flex items-center justify-between px-5 lg:px-8 h-16" style={{ background: "rgba(10,11,20,0.85)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-white" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
            <div><h1 className="text-white font-semibold text-sm lg:text-base" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h1>{subtitle && <p className="text-xs text-[#8A90AC] hidden sm:block">{subtitle}</p>}</div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-white/5"><Bell size={18} className="text-[#C7CBDE]" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: COLORS.magenta }} /></button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white" style={{ background: "linear-gradient(135deg,#4E7FFF,#FF5CA8)" }}>AM</div>
          </div>
        </div>
        <div className="p-5 lg:p-8">{children}</div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, change, tone = "blue" }) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between">
        <IconTile icon={Icon} tone={tone} />
        {change && <span className="text-xs font-medium" style={{ color: change.startsWith("-") ? COLORS.danger : COLORS.success }}>{change}</span>}
      </div>
      <div className="text-2xl font-bold text-white mt-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{value}</div>
      <div className="text-xs text-[#8A90AC] mt-1">{label}</div>
    </GlassCard>
  );
}

/* ============================== PARTICIPANT DASHBOARD ============================== */
function ParticipantDashboard({ go }) {
  const [active, setActive] = useState("dashboard");
  const items = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "myevents", label: "My Events", icon: Calendar },
    { key: "myregs", label: "My Registrations", icon: Ticket },
    { key: "certs", label: "Certificates", icon: Award },
    { key: "notifs", label: "Notifications", icon: Bell },
    { key: "profile", label: "Profile", icon: User },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  const myEvents = MY_REGISTRATIONS.map((r) => ({ ...r, event: EVENTS.find((e) => e.id === r.eventId) }));

  return (
    <DashboardShell items={items} active={active} setActive={setActive} title={items.find(i => i.key === active)?.label} subtitle="Welcome back, Aarav" roleLabel="Participant" roleTone="blue" go={go}>
      {active === "dashboard" && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard icon={Ticket} label="Registered Events" value="3" tone="blue" />
            <StatCard icon={CalendarClock} label="Upcoming Events" value="2" tone="violet" />
            <StatCard icon={CheckCircle2} label="Completed Events" value="1" tone="magenta" />
            <StatCard icon={Award} label="Certificates" value="2" tone="blue" />
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Upcoming Events</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {myEvents.filter(m => m.status === "Approved").map((m) => (
                <GlassCard key={m.regId} className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-white font-semibold text-sm">{m.event.name}</h4>
                      <p className="text-xs text-[#8A90AC] mt-1">{fmtDate(m.event.date)} · {m.event.location}</p>
                    </div>
                    <Badge tone="success">{m.status}</Badge>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <GhostButton icon={QrCode} className="!px-3 !py-1.5 text-xs">QR Check-in</GhostButton>
                    <GhostButton onClick={() => go("eventDetails", m.eventId)} className="!px-3 !py-1.5 text-xs">View Event</GhostButton>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      )}

      {active === "myevents" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myEvents.map((m) => (
            <GlassCard key={m.regId} hover className="overflow-hidden">
              <EventBanner variant={m.event.banner} className="h-24" />
              <div className="p-4">
                <h4 className="text-white font-semibold text-sm mb-1">{m.event.name}</h4>
                <p className="text-xs text-[#8A90AC] mb-3">{fmtDate(m.event.date)}</p>
                <Badge tone={m.status === "Completed" ? "default" : "success"}>{m.status}</Badge>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {active === "myregs" && (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <th className="p-4 font-medium">Registration ID</th><th className="p-4 font-medium">Event</th><th className="p-4 font-medium">Status</th><th className="p-4 font-medium">Payment</th><th className="p-4 font-medium">Action</th>
            </tr></thead>
            <tbody>
              {myEvents.map((m) => (
                <tr key={m.regId} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="p-4 font-mono text-xs text-[#C7CBDE]">{m.regId}</td>
                  <td className="p-4 text-white">{m.event.name}</td>
                  <td className="p-4"><Badge tone={m.status === "Completed" ? "default" : "success"}>{m.status}</Badge></td>
                  <td className="p-4"><Badge tone="blue">{m.payment}</Badge></td>
                  <td className="p-4"><GhostButton icon={Eye} className="!px-2.5 !py-1 text-xs">View</GhostButton></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}

      {active === "certs" && (
        <div className="grid sm:grid-cols-2 gap-5">
          {CERTIFICATES.map((c) => (
            <GlassCard key={c.id} className="p-5 flex items-center gap-4">
              <IconTile icon={Award} tone="violet" />
              <div className="flex-1">
                <h4 className="text-white font-semibold text-sm">{c.event}</h4>
                <p className="text-xs text-[#8A90AC]">{c.type} · Issued {fmtDate(c.date)}</p>
              </div>
              <GhostButton icon={Download} className="!px-3 !py-1.5 text-xs">Download</GhostButton>
            </GlassCard>
          ))}
        </div>
      )}

      {active === "notifs" && (
        <div className="space-y-3">
          {NOTIFICATIONS.map((n) => (
            <GlassCard key={n.id} className="p-4 flex gap-3 items-start" style={{ borderColor: n.unread ? "rgba(157,92,255,0.3)" : "rgba(255,255,255,0.08)" }}>
              <IconTile icon={n.type === "success" ? CheckCircle2 : n.type === "warning" ? AlertCircle : Bell} tone={n.type === "warning" ? "magenta" : "blue"} />
              <div className="flex-1">
                <div className="flex items-center justify-between"><h4 className="text-white text-sm font-medium">{n.title}</h4><span className="text-xs text-[#8A90AC]">{n.time}</span></div>
                <p className="text-xs text-[#8A90AC] mt-0.5">{n.body}</p>
              </div>
              {n.unread && <div className="w-2 h-2 rounded-full mt-1.5" style={{ background: COLORS.magenta }} />}
            </GlassCard>
          ))}
        </div>
      )}

      {active === "profile" && (
        <GlassCard className="p-6 max-w-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#4E7FFF,#FF5CA8)" }}>AM</div>
            <div><h3 className="text-white font-semibold">Aarav Mehta</h3><p className="text-xs text-[#8A90AC]">aarav.mehta@vitcollege.edu</p></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Full Name" defaultValue="Aarav Mehta" />
            <Input label="Email" defaultValue="aarav.mehta@vitcollege.edu" />
            <Input label="Phone" defaultValue="+91 98765 43210" />
            <Input label="College" defaultValue="VIT University" />
          </div>
          <PrimaryButton className="mt-6">Save Changes</PrimaryButton>
        </GlassCard>
      )}

      {active === "settings" && (
        <GlassCard className="p-6 max-w-2xl space-y-4">
          {["Email notifications", "SMS reminders", "Event recommendations", "Marketing emails"].map((s) => (
            <div key={s} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <span className="text-sm text-[#C7CBDE]">{s}</span>
              <ToggleLeft size={30} className="text-[#9D5CFF]" />
            </div>
          ))}
        </GlassCard>
      )}
    </DashboardShell>
  );
}

/* ============================== ORGANIZER: PARTICIPANTS TABLE ============================== */
function ParticipantsTable({ eventFilter }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filters = ["All", "Registered", "Pending", "Approved", "Paid", "Unpaid", "Attended", "Not Attended"];

  const rows = useMemo(() => REGISTRATIONS.filter((r) => {
    if (eventFilter && r.eventId !== eventFilter) return false;
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === "Pending") return r.status === "Pending";
    if (filter === "Approved") return r.status === "Approved";
    if (filter === "Paid") return r.payment === "Paid";
    if (filter === "Unpaid") return r.payment === "Unpaid";
    if (filter === "Attended") return r.attendance === "Checked-in";
    if (filter === "Not Attended") return r.attendance === "Not Checked-in";
    return true;
  }), [filter, search, eventFilter]);

  return (
    <GlassCard className="overflow-hidden">
      <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 flex-1 max-w-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Search size={14} className="text-[#8A90AC]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search participants..." className="bg-transparent outline-none text-xs text-white w-full placeholder:text-[#565C79]" />
        </div>
        <div className="flex gap-2 flex-wrap">
          <GhostButton icon={Download} className="!px-3 !py-1.5 text-xs">Export CSV</GhostButton>
        </div>
      </div>
      <div className="px-4 pt-3 flex gap-2 flex-wrap">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors" style={{ background: filter === f ? "linear-gradient(105deg,#4E7FFF,#9D5CFF)" : "rgba(255,255,255,0.05)", color: filter === f ? "#fff" : "#9096AC" }}>{f}</button>
        ))}
      </div>
      <div className="overflow-x-auto mt-3">
        <table className="w-full text-sm min-w-[900px]">
          <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <th className="p-4 font-medium">Name</th><th className="p-4 font-medium">Email</th><th className="p-4 font-medium">College</th><th className="p-4 font-medium">Team</th><th className="p-4 font-medium">Reg. ID</th><th className="p-4 font-medium">Payment</th><th className="p-4 font-medium">Attendance</th><th className="p-4 font-medium">Actions</th>
          </tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <td className="p-4 text-white font-medium">{r.name}</td>
                <td className="p-4 text-[#9096AC]">{r.email}</td>
                <td className="p-4 text-[#9096AC]">{r.college}</td>
                <td className="p-4 text-[#9096AC]">{r.team}</td>
                <td className="p-4 font-mono text-xs text-[#C7CBDE]">{r.id}</td>
                <td className="p-4"><Badge tone={r.payment === "Paid" ? "success" : r.payment === "Unpaid" ? "warning" : "default"}>{r.payment}</Badge></td>
                <td className="p-4"><Badge tone={r.attendance === "Checked-in" ? "success" : "default"}>{r.attendance}</Badge></td>
                <td className="p-4">
                  <div className="flex gap-1.5">
                    <button className="p-1.5 rounded-lg hover:bg-white/10"><Eye size={14} className="text-[#9096AC]" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-white/10"><Edit3 size={14} className="text-[#9096AC]" /></button>
                    {r.status === "Pending" && <button className="p-1.5 rounded-lg hover:bg-white/10"><CheckCircle2 size={14} style={{ color: COLORS.success }} /></button>}
                    <button className="p-1.5 rounded-lg hover:bg-white/10"><Trash2 size={14} className="text-[#FF8FA6]" /></button>
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={8}><EmptyState icon={ClipboardList} title="No participants match" subtitle="Try a different filter or search term." /></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="p-4 flex items-center justify-between text-xs text-[#8A90AC]" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <span>Showing {rows.length} of {REGISTRATIONS.length} participants</span>
        <div className="flex gap-1">
          <button className="p-1.5 rounded-lg hover:bg-white/10"><ChevronLeft size={14} /></button>
          <span className="px-2 py-1 rounded-lg" style={{ background: "rgba(157,92,255,0.15)" }}>1</span>
          <button className="p-1.5 rounded-lg hover:bg-white/10"><ChevronRight size={14} /></button>
        </div>
      </div>
    </GlassCard>
  );
}

/* ============================== ORGANIZER: CREATE EVENT ============================== */
function CreateEventForm({ notify }) {
  const [step, setStep] = useState(1);
  const [customFields, setCustomFields] = useState([{ id: 1, label: "Do you have prior hackathon experience?", type: "Radio" }]);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const sections = ["Basic Info", "Date & Venue", "Registration", "Custom Fields", "Rules"];

  const addField = () => setCustomFields((f) => [...f, { id: Date.now(), label: "", type: "Text" }]);
  const removeField = (id) => setCustomFields((f) => f.filter((x) => x.id !== id));

  const runAI = () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiResult({
        title: "PRISMTECH AI Innovate 2026",
        description: "A 24-hour student hackathon focused on applying AI to solve accessibility and sustainability challenges, with mentorship from industry practitioners.",
        eligibility: "Open to undergraduate and postgraduate students across all disciplines.",
        rules: ["Teams of 2–4 members.", "All code must be original and built during the event.", "Use of AI coding assistants is permitted and encouraged."],
        faqs: ["Do I need a team to register?", "Is there a registration fee?", "Will meals be provided?"],
      });
      setAiLoading(false);
      notify("success", "AI generated your event draft");
    }, 1400);
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-5" style={{ background: "linear-gradient(105deg, rgba(78,127,255,0.1), rgba(255,92,168,0.1))" }}>
        <div className="flex items-center gap-2 mb-2"><Sparkles size={16} style={{ color: COLORS.magenta }} /><span className="text-sm font-semibold text-white">AI Event Assistant</span></div>
        <p className="text-xs text-[#B0B5CC] mb-3">Describe your event and let Prism AI draft the title, description, rules, and FAQs.</p>
        <div className="flex gap-2">
          <input value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="e.g. A 24-hour AI hackathon for accessibility and sustainability" className="flex-1 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none placeholder:text-[#565C79]" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }} />
          <PrimaryButton onClick={runAI} disabled={aiLoading} icon={aiLoading ? Loader2 : Wand2}>{aiLoading ? "Generating..." : "Generate"}</PrimaryButton>
        </div>
        {aiResult && (
          <div className="mt-4 grid sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl text-xs text-[#C7CBDE]" style={{ background: "rgba(255,255,255,0.04)" }}><strong className="text-white block mb-1">Suggested Title</strong>{aiResult.title}</div>
            <div className="p-3 rounded-xl text-xs text-[#C7CBDE]" style={{ background: "rgba(255,255,255,0.04)" }}><strong className="text-white block mb-1">Eligibility</strong>{aiResult.eligibility}</div>
            <div className="p-3 rounded-xl text-xs text-[#C7CBDE] sm:col-span-2" style={{ background: "rgba(255,255,255,0.04)" }}><strong className="text-white block mb-1">Description</strong>{aiResult.description}</div>
          </div>
        )}
      </GlassCard>

      <div className="flex gap-1 overflow-x-auto pb-1">
        {sections.map((s, i) => (
          <button key={s} onClick={() => setStep(i + 1)} className="px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap" style={{ background: step === i + 1 ? "rgba(157,92,255,0.15)" : "transparent", color: step === i + 1 ? "#C4A3FF" : "#8A90AC", border: step === i + 1 ? "1px solid rgba(157,92,255,0.3)" : "1px solid rgba(255,255,255,0.06)" }}>{i + 1}. {s}</button>
        ))}
      </div>

      <GlassCard className="p-6">
        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Event Name" placeholder="PRISMTECH Hackathon 2026" className="sm:col-span-2" />
            <div className="sm:col-span-2"><label className="block text-xs font-medium text-[#9096AC] mb-1.5">Event Description</label><textarea rows={4} className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }} placeholder="Describe your event..." /></div>
            <Select label="Category" options={CATEGORIES} />
            <Input label="Organizer Name" placeholder="Prism AI Labs" />
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#9096AC] mb-1.5">Event Banner</label>
              <div className="rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer" style={{ background: "rgba(255,255,255,0.03)", border: "1.5px dashed rgba(255,255,255,0.15)" }}>
                <ImageIcon size={22} className="text-[#7B82A6]" /><span className="text-xs text-[#8A90AC]">Click or drag to upload banner (1200×400 recommended)</span>
              </div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Start Date" type="date" /><Input label="End Date" type="date" />
            <Input label="Start Time" type="time" /><Input label="End Time" type="time" />
            <Select label="Online / Offline" options={["Offline", "Online"]} />
            <Input label="Venue" placeholder="IIT Convergence Hall, Hyderabad" />
            <Input label="Meeting Link (if online)" placeholder="https://meet.prismai.io/..." className="sm:col-span-2" />
          </div>
        )}
        {step === 3 && (
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Registration Start" type="date" /><Input label="Registration Deadline" type="date" />
            <Input label="Maximum Participants" type="number" placeholder="1000" />
            <Input label="Registration Fee (₹)" type="number" placeholder="499" />
            <Select label="Individual / Team" options={["Individual", "Team"]} />
          </div>
        )}
        {step === 4 && (
          <div>
            <div className="flex items-center justify-between mb-4"><span className="text-sm text-white font-semibold">Custom Registration Fields</span><GhostButton onClick={addField} icon={Plus} className="!px-3 !py-1.5 text-xs">Add Field</GhostButton></div>
            <div className="space-y-3">
              {customFields.map((f) => (
                <div key={f.id} className="flex gap-2 items-center p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <input defaultValue={f.label} placeholder="Field label" className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-[#565C79]" />
                  <select defaultValue={f.type} className="rounded-lg px-2 py-1.5 text-xs text-white" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {["Text", "Dropdown", "Radio", "Checkbox", "File Upload"].map((t) => <option key={t} style={{ background: "#12131F" }}>{t}</option>)}
                  </select>
                  <button onClick={() => removeField(f.id)} className="p-1.5 rounded-lg hover:bg-white/10"><Trash2 size={14} className="text-[#FF8FA6]" /></button>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 5 && (
          <div className="space-y-4">
            {["Rules", "Eligibility", "Guidelines", "FAQs"].map((s) => (
              <div key={s}><label className="block text-xs font-medium text-[#9096AC] mb-1.5">{s}</label><textarea rows={3} className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }} placeholder={`Enter ${s.toLowerCase()}...`} /></div>
            ))}
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <GhostButton onClick={() => setStep((s) => Math.max(1, s - 1))} icon={ChevronLeft}>Back</GhostButton>
          <div className="flex gap-2">
            <GhostButton onClick={() => notify("info", "Draft saved")}>Save Draft</GhostButton>
            {step < 5 ? <PrimaryButton onClick={() => setStep((s) => s + 1)} icon={ChevronRight}>Next</PrimaryButton> : <PrimaryButton onClick={() => notify("success", "Event published successfully")} icon={Sparkles}>Publish Event</PrimaryButton>}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

/* ============================== ORGANIZER: QR ATTENDANCE ============================== */
function AttendancePage({ notify }) {
  const [scanned, setScanned] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [checkedIn, setCheckedIn] = useState(new Set(["REG-88214", "REG-88216", "REG-88218"]));
  const [scanIndex, setScanIndex] = useState(0);

  const simulateScan = () => {
    const r = REGISTRATIONS[scanIndex % REGISTRATIONS.length];
    setScanIndex((index) => index + 1);
    handleResult(r);
  };
  const handleSearch = () => {
    const r = REGISTRATIONS.find((x) => x.id.toLowerCase() === searchId.trim().toLowerCase());
    if (r) handleResult(r); else notify("error", "No registration found with that ID");
  };
  const handleResult = (r) => {
    if (checkedIn.has(r.id)) {
      notify("error", `${r.name} is already checked in`);
      setScanned({ ...r, duplicate: true });
      return;
    }
    setCheckedIn((s) => new Set(s).add(r.id));
    setScanned({ ...r, duplicate: false, time: new Date().toLocaleTimeString() });
    notify("success", `${r.name} checked in`);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <GlassCard className="p-6">
        <h3 className="text-white font-semibold mb-1">Scan QR Code</h3>
        <p className="text-xs text-[#8A90AC] mb-5">Point the camera at a participant's registration QR code.</p>
        <div className="aspect-square rounded-2xl flex flex-col items-center justify-center gap-3 mb-4" style={{ background: "rgba(255,255,255,0.03)", border: "1.5px dashed rgba(255,255,255,0.15)" }}>
          <QrCode size={64} className="text-[#5B6584]" />
          <span className="text-xs text-[#8A90AC]">Camera preview would appear here</span>
          <GhostButton onClick={simulateScan} icon={RefreshCw}>Simulate Scan</GhostButton>
        </div>
        <div className="flex gap-2">
          <Input placeholder="Or enter Registration ID (e.g. REG-88213)" value={searchId} onChange={(e) => setSearchId(e.target.value)} className="flex-1" />
          <div className="flex items-end"><PrimaryButton onClick={handleSearch} icon={Search}>Search</PrimaryButton></div>
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <h3 className="text-white font-semibold mb-4">Check-in Result</h3>
        {!scanned ? (
          <EmptyState icon={UserCheck} title="No scan yet" subtitle="Scan a QR code or search a registration ID to verify a participant." />
        ) : scanned.duplicate ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "rgba(255,92,122,0.15)" }}><XCircle size={30} style={{ color: COLORS.danger }} /></div>
            <h4 className="text-white font-semibold mb-1">Already Checked In</h4>
            <p className="text-xs text-[#8A90AC]">{scanned.name} was already checked in earlier for this event.</p>
          </div>
        ) : (
          <div>
            <div className="text-center mb-5">
              <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: "rgba(61,220,151,0.15)" }}><CheckCircle2 size={30} style={{ color: COLORS.success }} /></div>
              <h4 className="text-white font-semibold">Participant Verified ✓</h4>
            </div>
            <div className="space-y-2.5 text-sm">
              {[["Name", scanned.name], ["Event", EVENTS.find(e => e.id === scanned.eventId)?.name], ["Registration ID", scanned.id], ["Team", scanned.team], ["Check-in Time", scanned.time], ["Status", "Checked-in"]].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}><span className="text-[#8A90AC]">{k}</span><span className="text-white font-medium">{v}</span></div>
              ))}
            </div>
          </div>
        )}
      </GlassCard>

      <GlassCard className="lg:col-span-2 p-5">
        <div className="flex items-center justify-between mb-3"><h4 className="text-sm font-semibold text-white">Live Attendance</h4><span className="text-xs text-[#8A90AC]">{checkedIn.size} / {REGISTRATIONS.length} checked in</span></div>
        <div className="h-2 rounded-full w-full mb-4" style={{ background: "rgba(255,255,255,0.08)" }}><div className="h-2 rounded-full" style={{ width: `${(checkedIn.size / REGISTRATIONS.length) * 100}%`, background: "linear-gradient(90deg,#4E7FFF,#3DDC97)" }} /></div>
        <div className="grid sm:grid-cols-2 gap-2">
          {REGISTRATIONS.map((r) => (
            <div key={r.id} className="flex items-center justify-between px-3 py-2 rounded-lg text-xs" style={{ background: "rgba(255,255,255,0.03)" }}>
              <span className="text-[#C7CBDE]">{r.name}</span>
              {checkedIn.has(r.id) ? <Badge tone="success">In</Badge> : <Badge>Pending</Badge>}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* ============================== ORGANIZER: CERTIFICATES ============================== */
function CertificatesAdmin({ notify }) {
  const [selected, setSelected] = useState(new Set());
  const toggle = (id) => setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <GlassCard className="p-6 lg:col-span-1">
        <h3 className="text-white font-semibold mb-4">Certificate Template</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#9096AC] mb-1.5">Upload Logo</label>
            <div className="rounded-xl p-6 flex flex-col items-center gap-2" style={{ background: "rgba(255,255,255,0.03)", border: "1.5px dashed rgba(255,255,255,0.15)" }}><Upload size={18} className="text-[#7B82A6]" /><span className="text-[10px] text-[#8A90AC]">PNG, up to 2MB</span></div>
          </div>
          <Input label="Certificate Title" defaultValue="Certificate of Participation" />
          <div>
            <label className="block text-xs font-medium text-[#9096AC] mb-1.5">Add Signature</label>
            <div className="rounded-xl p-6 flex flex-col items-center gap-2" style={{ background: "rgba(255,255,255,0.03)", border: "1.5px dashed rgba(255,255,255,0.15)" }}><Edit3 size={18} className="text-[#7B82A6]" /><span className="text-[10px] text-[#8A90AC]">Upload signature image</span></div>
          </div>
        </div>
      </GlassCard>

      <div className="lg:col-span-2 space-y-5">
        <GlassCard className="p-8 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#12131F,#1a1d33)" }}>
          <div className="w-full max-w-lg aspect-[1.4/1] rounded-lg p-6 flex flex-col items-center justify-center text-center" style={{ background: "#fff", border: "6px double #9D5CFF" }}>
            <Award size={26} style={{ color: "#9D5CFF" }} />
            <div className="text-[10px] tracking-widest text-gray-500 mt-1">CERTIFICATE OF PARTICIPATION</div>
            <div className="text-lg font-semibold text-gray-800 mt-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Aarav Mehta</div>
            <div className="text-[10px] text-gray-500 mt-2 max-w-xs">has successfully participated in PRISMTECH Hackathon 2026 organized by Prism AI Labs</div>
            <div className="text-[9px] text-gray-400 mt-4">Sept 12–14, 2026</div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center justify-between mb-3"><h4 className="text-sm font-semibold text-white">Select Participants</h4><span className="text-xs text-[#8A90AC]">{selected.size} selected</span></div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {REGISTRATIONS.map((r) => (
              <label key={r.id} className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer" style={{ background: "rgba(255,255,255,0.03)" }}>
                <input type="checkbox" checked={selected.has(r.id)} onChange={() => toggle(r.id)} />
                <span className="text-sm text-[#C7CBDE] flex-1">{r.name}</span>
                <span className="text-xs text-[#8A90AC]">{r.id}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <PrimaryButton onClick={() => notify("success", `Generated ${selected.size || REGISTRATIONS.length} certificates`)} icon={Award}>Generate Certificates</PrimaryButton>
            <GhostButton icon={Send} onClick={() => notify("success", "Certificates emailed to participants")}>Email Certificates</GhostButton>
            <GhostButton icon={Download}>Download All</GhostButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

/* ============================== ORGANIZER DASHBOARD ============================== */
function OrganizerDashboard({ go, notify, initialSection }) {
  const [active, setActive] = useState(initialSection || "overview");
  const items = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "events", label: "Events", icon: Calendar },
    { key: "create", label: "Create Event", icon: PlusCircle },
    { key: "registrations", label: "Registrations", icon: ClipboardList },
    { key: "participants", label: "Participants", icon: Users },
    { key: "teams", label: "Teams", icon: Layers },
    { key: "attendance", label: "Attendance", icon: QrCode },
    { key: "payments", label: "Payments", icon: CreditCard },
    { key: "certificates", label: "Certificates", icon: Award },
    { key: "analytics", label: "Analytics", icon: BarChart3 },
    { key: "notifications", label: "Notifications", icon: Bell },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <DashboardShell items={items} active={active} setActive={setActive} title={items.find(i => i.key === active)?.label} subtitle="Prism AI Labs" roleLabel="Organizer" roleTone="violet" go={go}>
      {active === "overview" && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            <StatCard icon={Calendar} label="Total Events" value="12" change="+3 this month" tone="blue" />
            <StatCard icon={ClipboardList} label="Total Registrations" value="4,892" change="+18.2%" tone="violet" />
            <StatCard icon={Zap} label="Active Events" value="4" tone="magenta" />
            <StatCard icon={DollarSign} label="Revenue" value="₹2.4L" change="+24.6%" tone="blue" />
            <StatCard icon={UserCheck} label="Attendance Rate" value="68%" change="+5.1%" tone="violet" />
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            <GlassCard className="p-5 lg:col-span-2">
              <h4 className="text-sm font-semibold text-white mb-4">Registrations Over Time</h4>
              <div style={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REG_TREND}>
                    <defs><linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4E7FFF" stopOpacity={0.5} /><stop offset="100%" stopColor="#4E7FFF" stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="month" stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                    <Area type="monotone" dataKey="registrations" stroke="#4E7FFF" strokeWidth={2} fill="url(#regGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <h4 className="text-sm font-semibold text-white mb-4">Attendance Split</h4>
              <div style={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={ATTENDANCE_SPLIT} innerRadius={50} outerRadius={78} dataKey="value" paddingAngle={3}>
                      {ATTENDANCE_SPLIT.map((_, i) => <Cell key={i} fill={i === 0 ? COLORS.blue : "#3A3F5C"} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-xs mt-1">
                <span className="flex items-center gap-1.5 text-[#9096AC]"><span className="w-2 h-2 rounded-full" style={{ background: COLORS.blue }} /> Checked-in</span>
                <span className="flex items-center gap-1.5 text-[#9096AC]"><span className="w-2 h-2 rounded-full" style={{ background: "#3A3F5C" }} /> No-show</span>
              </div>
            </GlassCard>
          </div>
          <GlassCard className="p-5">
            <h4 className="text-sm font-semibold text-white mb-4">Event-wise Registrations</h4>
            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EVENT_WISE}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="name" stroke="#6B7190" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                  <Bar dataKey="registrations" radius={[6, 6, 0, 0]} fill="#9D5CFF" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}

      {active === "events" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EVENTS.map((e) => (
            <GlassCard key={e.id} hover className="overflow-hidden">
              <EventBanner variant={e.banner} className="h-28" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2"><Badge>{e.category}</Badge><Badge tone="success">Live</Badge></div>
                <h4 className="text-white font-semibold text-sm mb-1">{e.name}</h4>
                <p className="text-xs text-[#8A90AC] mb-3">{fmtDate(e.date)} · {e.registered} registered</p>
                <div className="flex gap-2">
                  <GhostButton icon={Eye} className="!px-3 !py-1.5 text-xs flex-1">View</GhostButton>
                  <GhostButton icon={Edit3} className="!px-3 !py-1.5 text-xs flex-1">Edit</GhostButton>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {active === "create" && <CreateEventForm notify={notify} />}
      {(active === "registrations" || active === "participants") && <ParticipantsTable />}
      {active === "teams" && (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}><th className="p-4 font-medium">Team</th><th className="p-4 font-medium">Event</th><th className="p-4 font-medium">Members</th><th className="p-4 font-medium">Status</th></tr></thead>
            <tbody>
              {["Byte Ninjas", "Quantum Leap", "Null Pointers"].map((t, i) => (
                <tr key={t} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="p-4 text-white font-medium">{t}</td>
                  <td className="p-4 text-[#9096AC]">PRISMTECH Hackathon 2026</td>
                  <td className="p-4 text-[#9096AC]">{2 + i} members</td>
                  <td className="p-4"><Badge tone={i === 2 ? "warning" : "success"}>{i === 2 ? "Pending Review" : "Confirmed"}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}
      {active === "attendance" && <AttendancePage notify={notify} />}
      {active === "payments" && (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}><th className="p-4 font-medium">Transaction</th><th className="p-4 font-medium">Participant</th><th className="p-4 font-medium">Event</th><th className="p-4 font-medium">Amount</th><th className="p-4 font-medium">Status</th></tr></thead>
            <tbody>
              {REGISTRATIONS.filter(r => r.payment !== "Free").map((r, i) => (
                <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="p-4 font-mono text-xs text-[#C7CBDE]">TXN-{2200 + i}</td>
                  <td className="p-4 text-white">{r.name}</td>
                  <td className="p-4 text-[#9096AC]">{EVENTS.find(e => e.id === r.eventId)?.name}</td>
                  <td className="p-4 text-white">{fmtMoney(EVENTS.find(e => e.id === r.eventId)?.fee || 0)}</td>
                  <td className="p-4"><Badge tone={r.payment === "Paid" ? "success" : r.payment === "Refunded" ? "danger" : "warning"}>{r.payment}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}
      {active === "certificates" && <CertificatesAdmin notify={notify} />}
      {active === "analytics" && <AnalyticsPage />}
      {active === "notifications" && (
        <GlassCard className="p-6 max-w-2xl">
          <h4 className="text-sm font-semibold text-white mb-4">Send Announcement</h4>
          <Select label="Event" options={EVENTS.map(e => e.name)} />
          <div className="mt-4"><label className="block text-xs font-medium text-[#9096AC] mb-1.5">Message</label><textarea rows={4} className="w-full rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }} placeholder="Venue has been changed to..." /></div>
          <PrimaryButton className="mt-4" onClick={() => notify("success", "Announcement sent to all registrants")} icon={Send}>Send to All Registrants</PrimaryButton>
        </GlassCard>
      )}
      {active === "settings" && (
        <GlassCard className="p-6 max-w-2xl space-y-4">
          <Input label="Organization Name" defaultValue="Prism AI Labs" />
          <Input label="Support Email" defaultValue="support@prismai.io" />
          {["Auto-approve registrations", "Send payment receipts", "Enable waitlist when full"].map((s) => (
            <div key={s} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}><span className="text-sm text-[#C7CBDE]">{s}</span><ToggleLeft size={30} className="text-[#9D5CFF]" /></div>
          ))}
        </GlassCard>
      )}
    </DashboardShell>
  );
}

/* ============================== ANALYTICS PAGE ============================== */
function AnalyticsPage() {
  const insights = [
    { icon: TrendingUp, title: "Registration growth is accelerating", body: "Weekly sign-ups grew 36% over the last two weeks — mostly driven by PRISMTECH Hackathon.", tone: "blue" },
    { icon: Target, title: "Hackathons outperform workshops 3:1", body: "Hackathon-category events convert 3x more page views into registrations than workshops.", tone: "violet" },
    { icon: AlertCircle, title: "18% drop-off at payment step", body: "Nearly 1 in 5 users abandon registration at payment. Consider adding UPI as a default option.", tone: "magenta" },
    { icon: Sparkles, title: "Recommendation", body: "Send a reminder email 48 hours before the registration deadline — historically lifts conversions by ~14%.", tone: "blue" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <StatCard icon={ClipboardList} label="Total Registrations" value="4,892" change="+18.2%" tone="blue" />
        <StatCard icon={Percent} label="Conversion Rate" value="42.6%" change="+3.4%" tone="violet" />
        <StatCard icon={UserCheck} label="Attendance Rate" value="68%" change="+5.1%" tone="magenta" />
        <StatCard icon={DollarSign} label="Revenue" value="₹2.4L" change="+24.6%" tone="blue" />
        <StatCard icon={XCircle} label="Cancellation Rate" value="4.1%" change="-1.2%" tone="violet" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <GlassCard className="p-5">
          <h4 className="text-sm font-semibold text-white mb-4">Revenue Analytics</h4>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="month" stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="#FF5CA8" strokeWidth={2.5} dot={{ r: 3, fill: "#FF5CA8" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <h4 className="text-sm font-semibold text-white mb-4">Participant Demographics</h4>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={DEMOGRAPHICS} innerRadius={45} outerRadius={78} dataKey="value" paddingAngle={2}>
                  {DEMOGRAPHICS.map((_, i) => <Cell key={i} fill={DEMO_COLORS[i]} />)}
                </Pie>
                <Legend verticalAlign="bottom" height={30} wrapperStyle={{ fontSize: 11, color: "#9096AC" }} />
                <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-semibold text-white flex items-center gap-2"><Sparkles size={15} style={{ color: COLORS.magenta }} /> AI Event Insights</h4>
          <GhostButton icon={Download} className="!px-3 !py-1.5 text-xs">Export Report</GhostButton>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {insights.map((ins, i) => (
            <GlassCard key={i} className="p-5 flex gap-3">
              <IconTile icon={ins.icon} tone={ins.tone} />
              <div><h5 className="text-white text-sm font-semibold mb-1">{ins.title}</h5><p className="text-xs text-[#8A90AC] leading-relaxed">{ins.body}</p></div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================== ADMIN PANEL ============================== */
function AdminPanel({ go }) {
  const [active, setActive] = useState("overview");
  const items = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "users", label: "Users", icon: Users },
    { key: "organizers", label: "Organizers", icon: UserCog },
    { key: "events", label: "Events", icon: Calendar },
    { key: "registrations", label: "Registrations", icon: ClipboardList },
    { key: "payments", label: "Payments", icon: CreditCard },
    { key: "categories", label: "Categories", icon: Layers },
    { key: "reports", label: "Reports", icon: FileText },
    { key: "settings", label: "Platform Settings", icon: Settings },
  ];
  const users = [
    { name: "Aarav Mehta", email: "aarav.mehta@vitcollege.edu", role: "Participant", status: "Active" },
    { name: "Prism AI Labs", email: "team@prismailabs.io", role: "Organizer", status: "Active" },
    { name: "SheBuilds Foundation", email: "hello@shebuilds.org", role: "Organizer", status: "Active" },
    { name: "Kavya Reddy", email: "kavya.reddy@mail.com", role: "Volunteer", status: "Active" },
    { name: "Suspicious User", email: "test123@mail.com", role: "Participant", status: "Suspended" },
  ];

  return (
    <DashboardShell items={items} active={active} setActive={setActive} title={items.find(i => i.key === active)?.label} subtitle="Super Admin Console" roleLabel="Super Admin" roleTone="danger" go={go}>
      {active === "overview" && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard icon={Users} label="Total Users" value="28,410" change="+6.4%" tone="blue" />
            <StatCard icon={Building2} label="Organizers" value="184" change="+12" tone="violet" />
            <StatCard icon={Calendar} label="Total Events" value="512" change="+9" tone="magenta" />
            <StatCard icon={DollarSign} label="Platform Revenue" value="₹18.6L" change="+21%" tone="blue" />
          </div>
          <GlassCard className="p-5">
            <h4 className="text-sm font-semibold text-white mb-4">Platform-wide Registration Trend</h4>
            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REG_TREND}>
                  <defs><linearGradient id="adminGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FF5CA8" stopOpacity={0.4} /><stop offset="100%" stopColor="#FF5CA8" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="month" stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6B7190" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#12131F", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }} />
                  <Area type="monotone" dataKey="registrations" stroke="#FF5CA8" strokeWidth={2} fill="url(#adminGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      )}

      {(active === "users" || active === "organizers") && (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}><th className="p-4 font-medium">Name</th><th className="p-4 font-medium">Email</th><th className="p-4 font-medium">Role</th><th className="p-4 font-medium">Status</th><th className="p-4 font-medium">Actions</th></tr></thead>
            <tbody>
              {users.filter(u => active === "organizers" ? u.role === "Organizer" : true).map((u) => (
                <tr key={u.email} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="p-4 text-white font-medium">{u.name}</td>
                  <td className="p-4 text-[#9096AC]">{u.email}</td>
                  <td className="p-4"><Badge tone="blue">{u.role}</Badge></td>
                  <td className="p-4"><Badge tone={u.status === "Active" ? "success" : "danger"}>{u.status}</Badge></td>
                  <td className="p-4"><div className="flex gap-1.5"><button className="p-1.5 rounded-lg hover:bg-white/10"><Eye size={14} className="text-[#9096AC]" /></button><button className="p-1.5 rounded-lg hover:bg-white/10"><Shield size={14} className="text-[#9096AC]" /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}

      {active === "events" && (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-[#8A90AC]" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}><th className="p-4 font-medium">Event</th><th className="p-4 font-medium">Organizer</th><th className="p-4 font-medium">Registrations</th><th className="p-4 font-medium">Status</th></tr></thead>
            <tbody>
              {EVENTS.map((e) => (
                <tr key={e.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <td className="p-4 text-white font-medium">{e.name}</td>
                  <td className="p-4 text-[#9096AC]">{e.organizer}</td>
                  <td className="p-4 text-[#9096AC]">{e.registered.toLocaleString()}</td>
                  <td className="p-4"><Badge tone="success">Live</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}

      {active === "registrations" && <ParticipantsTable />}
      {active === "payments" && (
        <GlassCard className="p-6"><EmptyState icon={CreditCard} title="Platform payment ledger" subtitle="Aggregated transactions across all organizers appear here." /></GlassCard>
      )}
      {active === "categories" && (
        <div className="grid sm:grid-cols-3 gap-4">
          {CATEGORIES.map((c) => (
            <GlassCard key={c} className="p-4 flex items-center justify-between">
              <span className="text-sm text-white">{c}</span>
              <Badge tone="blue">{EVENTS.filter(e => e.category === c).length} events</Badge>
            </GlassCard>
          ))}
        </div>
      )}
      {active === "reports" && (
        <div className="grid sm:grid-cols-2 gap-4">
          {["Monthly Registration Report", "Revenue Summary", "Attendance Report", "Organizer Performance"].map((r) => (
            <GlassCard key={r} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3"><IconTile icon={FileText} /><span className="text-sm text-white font-medium">{r}</span></div>
              <GhostButton icon={Download} className="!px-3 !py-1.5 text-xs">Export</GhostButton>
            </GlassCard>
          ))}
        </div>
      )}
      {active === "settings" && (
        <GlassCard className="p-6 max-w-2xl space-y-4">
          <Input label="Platform Name" defaultValue="Prism AI" />
          <Input label="Support Contact" defaultValue="support@prismai.io" />
          {["Require organizer verification", "Enable platform-wide maintenance mode", "Allow public event discovery"].map((s) => (
            <div key={s} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}><span className="text-sm text-[#C7CBDE]">{s}</span><ToggleLeft size={30} className="text-[#9D5CFF]" /></div>
          ))}
        </GlassCard>
      )}
    </DashboardShell>
  );
}

/* ============================== ROOT APP ============================== */
export default function PrismAI() {
  const [view, setView] = useState("landing");
  const [selectedEventId, setSelectedEventId] = useState("ev1");
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, msg) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 2800);
  }, []);

  const go = useCallback((page, arg) => {
    if (page === "eventDetails" && arg) setSelectedEventId(arg);
    setView(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openEvent = (id, thenRegister) => {
    setSelectedEventId(id);
    setView(thenRegister ? "register" : "eventDetails");
    window.scrollTo({ top: 0 });
  };

  const currentEvent = EVENTS.find((e) => e.id === selectedEventId);
  const showChrome = !["organizer", "admin", "dashboard"].includes(view);

  return (
    <div className="min-h-screen w-full" style={{ background: "#0A0B14", fontFamily: "Inter, sans-serif" }}>
      <style>{`
        @import url('${FONT_IMPORT}');
        * { scrollbar-width: thin; scrollbar-color: #3A3F5C transparent; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: #3A3F5C; border-radius: 8px; }
        @keyframes fadein { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        body { -webkit-font-smoothing: antialiased; }
        select option { background: #12131F; }
      `}</style>

      {showChrome && <Navbar go={go} active={view} notifCount={3} />}

      {view === "landing" && <Landing go={go} />}
      {view === "events" && <EventsPage go={go} openEvent={openEvent} />}
      {view === "eventDetails" && <EventDetails event={currentEvent} go={go} register={(id) => openEvent(id, true)} />}
      {view === "register" && <RegistrationFlow event={currentEvent} go={go} notify={notify} />}
      {view === "login" && <AuthPage mode="login" go={go} notify={notify} />}
      {view === "signup" && <AuthPage mode="signup" go={go} notify={notify} />}
      {view === "forgot" && <AuthPage mode="forgot" go={go} notify={notify} />}
      {view === "dashboard" && <ParticipantDashboard go={go} />}
      {view === "organizer" && <OrganizerDashboard go={go} notify={notify} />}
      {view === "admin" && <AdminPanel go={go} />}

      <Toast toast={toast} />

      {/* Quick role switcher for demo purposes */}
      {showChrome === false ? null : null}
      {(view !== "landing") && (
        <div className="fixed bottom-5 left-5 z-50 hidden md:flex flex-col gap-2">
          <GlassCard className="p-2 flex gap-1">
            {[["dashboard", User, "Participant"], ["organizer", Building2, "Organizer"], ["admin", Shield, "Admin"]].map(([key, Icon, label]) => (
              <button key={key} title={label} onClick={() => go(key)} className="p-2 rounded-lg transition-colors" style={{ background: view === key ? "linear-gradient(105deg,#4E7FFF,#9D5CFF)" : "transparent" }}>
                <Icon size={15} color={view === key ? "#fff" : "#8A90AC"} />
              </button>
            ))}
          </GlassCard>
        </div>
      )}
    </div>
  );
}
