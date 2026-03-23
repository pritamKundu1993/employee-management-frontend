// pages/EditEmployee.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { API } from '../api';
import { employeeSchema, type EmployeeFormValues } from '../schemas/Employee.schema';
import { Field } from '../components';

export default function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [newPreview, setNewPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState('');

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<EmployeeFormValues>({
        resolver: zodResolver(employeeSchema),
    });

    useEffect(() => {
        API.get(`/employees/${id}`)
            .then((res) => {
                const d = res.data;
                reset({
                    name: d.name,
                    email: d.email,
                    position: d.position,
                    salary: String(d.salary),
                });
                setCurrentImage(d.image);
            })
            .catch(() => toast.error('Could not load employee'))
            .finally(() => setLoading(false));
    }, [id, reset]);

    const handleFileChange = (file: File | null) => {
        if (!file) return;
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => setNewPreview(e.target?.result as string);
        reader.readAsDataURL(file);
    };

    const onSubmit = async (data: EmployeeFormValues) => {
        setSubmitting(true);
        try {
            const fd = new FormData();
            fd.append('name', data.name);
            fd.append('email', data.email);
            fd.append('position', data.position);
            fd.append('salary', data.salary);
            const fileInput = document.getElementById('edit-file-input') as HTMLInputElement;
            if (fileInput?.files?.[0]) fd.append('image', fileInput.files[0]);
            await API.put(`/employees/${id}`, fd);
            toast.success('Employee updated');
            navigate('/');
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : ((err as { response?: { data?: { message?: string } } })?.response?.data
                          ?.message ?? 'Failed to add employee');
            toast.error(message);
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass = (hasError: boolean) =>
        `w-full px-3.5 py-2.5 bg-[#161624] border rounded-lg text-sm text-slate-200 placeholder-slate-600 outline-none transition-all ${
            hasError
                ? 'border-red-400/60 focus:border-red-400'
                : 'border-white/8 focus:border-emerald-400/60 focus:shadow-[0_0_0_3px_rgba(110,231,183,0.07)]'
        }`;

    const displayImage =
        newPreview || (currentImage ? `http://localhost:5000${currentImage}` : null);

    if (loading) {
        return (
            <div className="flex items-center gap-3 text-slate-600 text-xs tracking-widest px-8 pt-20">
                <div className="w-5 h-5 border-2 border-white/10 border-t-emerald-400 rounded-full animate-spin" />
                Loading employee data...
            </div>
        );
    }

    return (
        <div className="max-w-lg mx-auto px-6 py-10">
            {/* Back */}
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[3px] text-slate-500 hover:text-emerald-400 transition-colors mb-8"
            >
                <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                >
                    <path d="m15 18-6-6 6-6" />
                </svg>
                Back to list
            </Link>

            {/* Title */}
            <div className="mb-8">
                <h1
                    className="font-display text-3xl font-extrabold leading-none mb-1.5"
                    style={{
                        background: 'linear-gradient(120deg, #e8e8f0 40%, #6ee7b7)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                >
                    Edit Employee
                </h1>
                <p className="text-[10px] uppercase tracking-[3px] text-slate-500">
                    Update team member details
                </p>
            </div>

            {/* Card */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="bg-[#0f0f1a] border border-white/6 rounded-2xl p-7 flex flex-col gap-5">
                    <Field label="Full Name" error={errors.name?.message}>
                        <input
                            {...register('name')}
                            className={inputClass(!!errors.name)}
                            placeholder="Full name"
                        />
                    </Field>

                    <Field label="Email Address" error={errors.email?.message}>
                        <input
                            {...register('email')}
                            type="email"
                            className={inputClass(!!errors.email)}
                            placeholder="email@company.com"
                        />
                    </Field>

                    <Field label="Position" error={errors.position?.message}>
                        <input
                            {...register('position')}
                            className={inputClass(!!errors.position)}
                            placeholder="e.g. Backend Engineer"
                        />
                    </Field>

                    <Field label="Salary (₹)" error={errors.salary?.message}>
                        <input
                            {...register('salary')}
                            type="number"
                            className={inputClass(!!errors.salary)}
                            placeholder="60000"
                        />
                    </Field>

                    <Field label="Profile Image">
                        <div
                            className="relative border-2 border-dashed border-white/10 hover:border-emerald-400/30 hover:bg-white/2 rounded-xl px-5 py-7 text-center cursor-pointer transition-all"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                                e.preventDefault();
                                handleFileChange(e.dataTransfer.files?.[0] ?? null);
                            }}
                        >
                            <input
                                id="edit-file-input"
                                type="file"
                                accept="image/*"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                            />
                            <div className="text-2xl mb-2">🖼</div>
                            <p className="text-xs text-slate-500">
                                {currentImage && !newPreview
                                    ? 'Click to replace current image'
                                    : 'Click or drag & drop to upload'}
                            </p>
                            {fileName && (
                                <p className="text-xs text-emerald-400 mt-2">✓ {fileName}</p>
                            )}
                        </div>
                        {displayImage && (
                            <img
                                src={displayImage}
                                alt="Preview"
                                className="w-full max-h-48 object-cover rounded-lg border border-white/8 mt-2"
                            />
                        )}
                    </Field>

                    {/* Actions */}
                    <div className="flex gap-2.5 pt-1">
                        <Link
                            to="/"
                            className="px-5 py-3 bg-[#161624] border border-white/8 text-slate-400 rounded-lg text-xs hover:border-white/15 hover:text-slate-200 transition-all"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 py-3 bg-emerald-400 text-[#080810] rounded-lg text-sm font-bold tracking-wide hover:bg-emerald-300 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                            style={{ fontFamily: 'Syne, sans-serif' }}
                        >
                            {submitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
