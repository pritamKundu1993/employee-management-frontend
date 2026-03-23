// components/Navbar.tsx
import { NavLink } from 'react-router-dom';

export default function Navbar() {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide border transition-all duration-200 ${
            isActive
                ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/25'
                : 'text-slate-500 border-transparent hover:text-slate-200 hover:bg-white/5 hover:border-white/10'
        }`;

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between px-8 h-16 bg-[#080810]/85 backdrop-blur-xl border-b border-white/5">
            {/* Logo */}
            <div className="flex flex-col gap-0.5">
                <span className="text-[9px] tracking-[4px] uppercase text-emerald-400 leading-none">
                    // system
                </span>
                <span
                    className="font-display text-lg font-extrabold leading-tight"
                    style={{
                        background: 'linear-gradient(120deg, #e8e8f0 50%, #6ee7b7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    EmpTrack
                </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-1">
                <NavLink to="/" className={linkClass} end>
                    <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                    >
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    Employees
                </NavLink>

                <NavLink to="/add" className={linkClass}>
                    <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                    >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 8v8M8 12h8" />
                    </svg>
                    Add New
                </NavLink>
            </div>
        </nav>
    );
}
