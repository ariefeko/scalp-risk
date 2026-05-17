export default function SecondaryButton({ className = '', children, ...props }) {
    return (
        <button
            {...props}
            className={`inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 ${className}`}
        >
            {children}
        </button>
    );
}
