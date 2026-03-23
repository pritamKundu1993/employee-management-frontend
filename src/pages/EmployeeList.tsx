import { useCallback, useEffect, useState } from 'react';
import { API } from '../api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

interface Employee {
    id: number;
    name: string;
    email: string;
    position: string;
    salary: number;
    image: string | null;
    createdAt: string;
}

function initials(name: string) {
    return name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

function formatSalary(n: number) {
    return '₹' + Number(n).toLocaleString('en-IN');
}

export default function EmployeeList() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const fetchEmployees = useCallback(async (q?: string) => {
        setLoading(true);
        try {
            const url = q ? `/employees?search=${encodeURIComponent(q)}` : '/employees';
            const res = await API.get(url);
            setEmployees(res.data.data || []);
            setTotal(res.data.total ?? 0);
        } catch {
            toast.error('Failed to load employees');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const t = setTimeout(() => fetchEmployees(search), 300);
        return () => clearTimeout(t);
    }, [search, fetchEmployees]);

    const handleDelete = async (id: number) => {
        if (!confirm('Remove this employee?')) return;
        setDeletingId(id);
        try {
            await API.delete(`/employees/${id}`);
            toast.success('Employee removed');
            fetchEmployees(search);
        } catch {
            toast.error('Delete failed');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-8 py-10">
            {/* Header */}
            <div className="flex items-end justify-between flex-wrap gap-5 mb-9">
                <div>
                    <p className="text-[10px] uppercase tracking-[3px] text-emerald-400 mb-1">
                        // see
                    </p>
                    <h1
                        className="font-display text-3xl font-extrabold leading-none"
                        style={{
                            background: 'linear-gradient(120deg, #e8e8f0 40%, #6ee7b7)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        All Employees
                    </h1>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                    {/* Search */}
                    <div className="relative">
                        <svg
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            className="pl-9 pr-4 py-2.5 bg-[#0f0f1a] border border-white/8 rounded-lg text-xs text-slate-200 placeholder-slate-600 outline-none focus:border-emerald-400/50 transition-colors min-w-55"
                            placeholder="Search employees..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Count chip */}
                    <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-400/10 border border-emerald-400/20 rounded-lg text-xs text-emerald-400">
                        <span className="font-display font-bold text-base leading-none">
                            {total}
                        </span>
                        staff
                    </div>

                    {/* Add button */}
                    <Link
                        to="/add"
                        className="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-400 text-[#080810] rounded-lg text-xs font-bold tracking-wide hover:bg-emerald-300 transition-colors"
                        style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                        <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.5}
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add New
                    </Link>
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="flex flex-col items-center gap-4 py-20 text-slate-600 text-xs tracking-widest">
                    <div className="w-7 h-7 border-2 border-white/10 border-t-emerald-400 rounded-full animate-spin" />
                    Loading employees...
                </div>
            ) : employees.length === 0 ? (
                <div className="flex flex-col items-center gap-4 py-20 text-slate-600 text-xs tracking-widest">
                    <span className="text-4xl">◎</span>
                    {search
                        ? `No results for "${search}"`
                        : 'No employees yet. Add your first one!'}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {employees.map((emp, i) => (
                        <div
                            key={emp.id}
                            className="bg-[#0f0f1a] border border-white/6 rounded-2xl overflow-hidden hover:border-emerald-400/25 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-250"
                            style={{ animationDelay: `${i * 60}ms` }}
                        >
                            {/* Image / placeholder */}
                            {emp.image ? (
                                <img
                                    src={`http://localhost:5000${emp.image}`}
                                    alt={emp.name}
                                    className="w-full h-40 object-cover block"
                                    onError={(e) => {
                                        (e.currentTarget as HTMLImageElement).style.display =
                                            'none';
                                    }}
                                />
                            ) : (
                                <div className="w-full h-40 bg-[#161624] flex items-center justify-center font-display text-4xl font-extrabold text-emerald-400 tracking-widest border-b border-white/5">
                                    {initials(emp.name)}
                                </div>
                            )}

                            {/* Body */}
                            <div className="p-4">
                                <p className="font-display font-bold text-base truncate mb-0.5 text-emerald-400">
                                    {emp.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate mb-3">{emp.email}</p>

                                <div className="flex gap-1.5 flex-wrap mb-4">
                                    <span className="text-[10px] px-2 py-1 rounded-md bg-indigo-400/10 text-indigo-300 border border-indigo-400/20">
                                        {emp.position}
                                    </span>
                                    <span className="text-[10px] px-2 py-1 rounded-md bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                                        {formatSalary(emp.salary)}
                                    </span>
                                </div>

                                <div className="flex gap-2">
                                    <Link
                                        to={`/edit/${emp.id}`}
                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#161624] border border-white/8 text-slate-400 rounded-lg text-xs hover:border-indigo-400/40 hover:text-indigo-300 transition-all"
                                    >
                                        <svg
                                            className="w-3 h-3"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5" />
                                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => handleDelete(emp.id)}
                                        disabled={deletingId === emp.id}
                                        className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 rounded-lg text-xs hover:bg-red-400/8 hover:text-red-400 hover:border hover:border-red-400/25 transition-all disabled:opacity-40 disabled:cursor-not-allowed border border-transparent"
                                    >
                                        <svg
                                            className="w-3 h-3"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                        </svg>
                                        {deletingId === emp.id ? '...' : 'Remove'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
