import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;
    const profileForm = useForm({
        name: user.name,
        email: user.email,
    });
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });
    const deleteForm = useForm({
        password: '',
    });

    function updateProfile(event) {
        event.preventDefault();
        profileForm.patch('/profile');
    }

    function updatePassword(event) {
        event.preventDefault();
        passwordForm.put('/password', {
            onSuccess: () => passwordForm.reset(),
        });
    }

    function deleteAccount(event) {
        event.preventDefault();
        deleteForm.delete('/profile');
    }

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold text-slate-900">Profile</h2>}
        >
            <Head title="Profile" />

            <div className="py-12">
                <div className="mx-auto grid max-w-3xl gap-6 px-4 sm:px-6 lg:px-8">
                    <section className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">
                            Profile Information
                        </h3>
                        <form onSubmit={updateProfile} className="mt-6 space-y-4">
                            <div>
                                <InputLabel htmlFor="name" value="Name" />
                                <TextInput
                                    id="name"
                                    value={profileForm.data.name}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        profileForm.setData('name', event.target.value)
                                    }
                                />
                                <InputError message={profileForm.errors.name} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    value={profileForm.data.email}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        profileForm.setData('email', event.target.value)
                                    }
                                />
                                <InputError message={profileForm.errors.email} className="mt-2" />
                            </div>

                            {mustVerifyEmail && user.email_verified_at === null ? (
                                <p className="text-sm text-slate-600">
                                    Your email is unverified.{' '}
                                    <Link
                                        href="/email/verification-notification"
                                        method="post"
                                        as="button"
                                        className="text-teal-700 underline"
                                    >
                                        Resend verification email.
                                    </Link>
                                </p>
                            ) : null}
                            {status === 'verification-link-sent' ? (
                                <p className="text-sm text-green-700">
                                    A new verification link has been sent.
                                </p>
                            ) : null}

                            <PrimaryButton disabled={profileForm.processing}>Save</PrimaryButton>
                        </form>
                    </section>

                    <section className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">
                            Update Password
                        </h3>
                        <form onSubmit={updatePassword} className="mt-6 space-y-4">
                            <div>
                                <InputLabel htmlFor="current_password" value="Current Password" />
                                <TextInput
                                    id="current_password"
                                    type="password"
                                    value={passwordForm.data.current_password}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        passwordForm.setData('current_password', event.target.value)
                                    }
                                />
                                <InputError message={passwordForm.errors.current_password} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="new_password" value="New Password" />
                                <TextInput
                                    id="new_password"
                                    type="password"
                                    value={passwordForm.data.password}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        passwordForm.setData('password', event.target.value)
                                    }
                                />
                                <InputError message={passwordForm.errors.password} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="password_confirmation" value="Confirm Password" />
                                <TextInput
                                    id="password_confirmation"
                                    type="password"
                                    value={passwordForm.data.password_confirmation}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        passwordForm.setData(
                                            'password_confirmation',
                                            event.target.value,
                                        )
                                    }
                                />
                            </div>
                            <PrimaryButton disabled={passwordForm.processing}>Save Password</PrimaryButton>
                        </form>
                    </section>

                    <section className="rounded-lg bg-white p-6 shadow">
                        <h3 className="text-lg font-semibold text-slate-950">
                            Delete Account
                        </h3>
                        <form onSubmit={deleteAccount} className="mt-6 space-y-4">
                            <div>
                                <InputLabel htmlFor="delete_password" value="Password" />
                                <TextInput
                                    id="delete_password"
                                    type="password"
                                    value={deleteForm.data.password}
                                    className="mt-1 block w-full"
                                    onChange={(event) =>
                                        deleteForm.setData('password', event.target.value)
                                    }
                                />
                                <InputError message={deleteForm.errors.password} className="mt-2" />
                            </div>
                            <DangerButton disabled={deleteForm.processing}>Delete Account</DangerButton>
                        </form>
                    </section>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
