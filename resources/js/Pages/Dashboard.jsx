import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold text-slate-900">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">
                            Welcome back.
                        </h3>
                        <p className="mt-2 text-sm text-slate-600">
                            Upload a screenshot and review extracted OCR metrics.
                        </p>
                        <Link
                            href="/ocr"
                            className="mt-5 inline-flex rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                        >
                            Open OCR
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
