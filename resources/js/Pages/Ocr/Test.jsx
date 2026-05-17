import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PrimaryButton from '@/Components/PrimaryButton';
import { Head, useForm } from '@inertiajs/react';

const fields = [
    ['distance_km', 'Distance', 'km'],
    ['pace', 'Pace', '/km'],
    ['calories', 'Calories', 'Cal'],
    ['elevation_m', 'Elevation', 'm'],
    ['moving_time', 'Moving Time', ''],
];

export default function Test({ text = '', data = null }) {
    const form = useForm({
        image: null,
    });

    function submit(event) {
        event.preventDefault();
        form.post('/ocr', {
            forceFormData: true,
        });
    }

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold text-slate-900">OCR Review</h2>}
        >
            <Head title="OCR Review" />

            <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <form onSubmit={submit} className="h-fit rounded-lg bg-white p-6 shadow">
                    <label className="block text-sm font-medium text-slate-700">
                        Screenshot image
                    </label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(event) =>
                            form.setData('image', event.target.files?.[0] || null)
                        }
                        className="mt-2 block w-full rounded-md border border-slate-300 text-sm file:mr-4 file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
                    />
                    {form.errors.image ? (
                        <p className="mt-2 text-sm text-red-600">{form.errors.image}</p>
                    ) : null}

                    <PrimaryButton className="mt-5" disabled={form.processing}>
                        {form.processing ? 'Processing...' : 'Process OCR'}
                    </PrimaryButton>
                </form>

                <div className="grid gap-6">
                    <section className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">Parsed Data</h3>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {fields.map(([key, label, unit]) => (
                                <div key={key} className="rounded-md border border-slate-200 p-4">
                                    <p className="text-sm text-slate-500">{label}</p>
                                    <p className="mt-1 text-xl font-semibold text-slate-950">
                                        {data?.[key] ?? '-'}
                                        {data?.[key] && unit ? (
                                            <span className="ml-1 text-sm font-medium text-slate-500">
                                                {unit}
                                            </span>
                                        ) : null}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">Raw Text</h3>
                        <pre className="mt-4 min-h-44 overflow-auto rounded-md bg-slate-950 p-4 text-sm leading-6 text-slate-100">
                            {text || 'OCR output will appear here.'}
                        </pre>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
