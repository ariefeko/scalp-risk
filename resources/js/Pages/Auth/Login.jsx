import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event) {
        event.preventDefault();
        form.post('/login', {
            onFinish: () => form.reset('password'),
        });
    }

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status ? <div className="mb-4 text-sm text-green-700">{status}</div> : null}

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={form.data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        autoFocus
                        onChange={(event) => form.setData('email', event.target.value)}
                    />
                    <InputError message={form.errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={form.data.password}
                        className="mt-1 block w-full"
                        autoComplete="current-password"
                        onChange={(event) => form.setData('password', event.target.value)}
                    />
                    <InputError message={form.errors.password} className="mt-2" />
                </div>

                <label className="mt-4 flex items-center">
                    <Checkbox
                        name="remember"
                        checked={form.data.remember}
                        onChange={(event) => form.setData('remember', event.target.checked)}
                    />
                    <span className="ms-2 text-sm text-slate-600">Remember me</span>
                </label>

                <div className="mt-4 flex items-center justify-end gap-4">
                    {canResetPassword ? (
                        <Link href="/forgot-password" className="text-sm text-slate-600 underline hover:text-slate-900">
                            Forgot your password?
                        </Link>
                    ) : null}
                    <PrimaryButton disabled={form.processing}>Log in</PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
