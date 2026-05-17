import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth?.user;

    return (
        <div className="min-h-screen bg-stone-100">
            <nav className="border-b border-stone-300 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard" className="text-lg font-semibold text-slate-950">
                            Scalp Risk
                        </Link>
                        <Link href="/ocr" className="text-sm font-medium text-slate-600 hover:text-teal-700">
                            OCR
                        </Link>
                        <Link href="/profile" className="text-sm font-medium text-slate-600 hover:text-teal-700">
                            Profile
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-slate-500 sm:inline">
                            {user?.name}
                        </span>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="text-sm font-medium text-slate-600 hover:text-red-700"
                        >
                            Log Out
                        </Link>
                    </div>
                </div>
            </nav>

            {header ? (
                <header className="bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            ) : null}

            <main>{children}</main>
        </div>
    );
}
