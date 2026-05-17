import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const form = useForm({ email: '' });

    function submit(event) {
        event.preventDefault();
        form.post('/forgot-password');
    }

    return (
        <GuestLayout>
            <Head title="Forgot Password" />
            <p className="mb-4 text-sm text-slate-600">
                Enter your email and we will send a password reset link.
            </p>
            {status ? <div className="mb-4 text-sm text-green-700">{status}</div> : null}
            <form onSubmit={submit}>
                <InputLabel htmlFor="email" value="Email" />
                <TextInput
                    id="email"
                    type="email"
                    value={form.data.email}
                    className="mt-1 block w-full"
                    onChange={(event) => form.setData('email', event.target.value)}
                />
                <InputError message={form.errors.email} className="mt-2" />
                <div className="mt-4 flex justify-end">
                    <PrimaryButton disabled={form.processing}>Email Password Reset Link</PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
