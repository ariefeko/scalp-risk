import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const form = useForm({});

    function submit(event) {
        event.preventDefault();
        form.post('/email/verification-notification');
    }

    return (
        <GuestLayout>
            <Head title="Email Verification" />
            <p className="mb-4 text-sm text-slate-600">
                Please verify your email address using the link we sent you.
            </p>
            {status === 'verification-link-sent' ? (
                <div className="mb-4 text-sm text-green-700">
                    A new verification link has been sent.
                </div>
            ) : null}
            <form onSubmit={submit} className="flex items-center justify-between">
                <PrimaryButton disabled={form.processing}>Resend Email</PrimaryButton>
                <Link href="/logout" method="post" as="button" className="text-sm text-slate-600 underline">
                    Log Out
                </Link>
            </form>
        </GuestLayout>
    );
}
