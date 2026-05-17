import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const form = useForm({ password: '' });

    function submit(event) {
        event.preventDefault();
        form.post('/confirm-password', {
            onFinish: () => form.reset('password'),
        });
    }

    return (
        <GuestLayout>
            <Head title="Confirm Password" />
            <p className="mb-4 text-sm text-slate-600">
                Confirm your password before continuing.
            </p>
            <form onSubmit={submit}>
                <InputLabel htmlFor="password" value="Password" />
                <TextInput
                    id="password"
                    type="password"
                    value={form.data.password}
                    className="mt-1 block w-full"
                    autoFocus
                    onChange={(event) => form.setData('password', event.target.value)}
                />
                <InputError message={form.errors.password} className="mt-2" />
                <div className="mt-4 flex justify-end">
                    <PrimaryButton disabled={form.processing}>Confirm</PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
