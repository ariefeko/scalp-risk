export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-stone-100 pt-6 sm:justify-center sm:pt-0">
            <div className="mb-6 text-2xl font-semibold text-slate-950">
                Scalp Risk
            </div>
            <div className="w-full overflow-hidden bg-white px-6 py-4 shadow sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}
