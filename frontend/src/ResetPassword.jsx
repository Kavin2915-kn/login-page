
import { useState } from 'react'
import {
    ShieldCheck,
    Lock,
    Eye,
    EyeOff,
    ArrowRight
} from 'lucide-react'
import './AuthFlow.css'

function ResetPassword() {
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const token = new URLSearchParams(
        window.location.search
    ).get('token')

    const handleReset = async (e) => {
        e.preventDefault()
        setMessage('')

        if (!token) {
            setMessage('Invalid reset link. Please request a new link.')
            return
        }

        if (password.length < 8) {
            setMessage('Password must contain at least 8 characters.')
            return
        }

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.')
            return
        }

        try {
            setLoading(true)
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/auth/reset-password`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        token,
                        new_password: password
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.detail || 'Password reset failed.'
                )
            }

            setSuccess(true)
            setMessage('Your password has been reset successfully!')

        } catch (error) {
            setMessage(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-container">

                <header className="auth-brand">
                    <div className="auth-logo">
                        <ShieldCheck size={30} />
                    </div>
                    <h1>Auth<span>Flow</span></h1>
                    <p>Secure access. Simple experience.</p>
                </header>

                <div className="auth-card">

                    <div className="auth-heading">
                        <span className="auth-eyebrow">
                            PASSWORD RECOVERY
                        </span>

                        <h2>
                            {success
                                ? 'Password Updated!'
                                : 'Create New Password'}
                        </h2>

                        <p>
                            {success
                                ? 'Your account password has been changed.'
                                : 'Enter your new password below.'}
                        </p>
                    </div>

                    {!success && token && (
                        <form
                            onSubmit={handleReset}
                            className="auth-form"
                        >

                            <div className="auth-field">
                                <label htmlFor="new-password">
                                    New Password
                                </label>

                                <div className="auth-input-wrap">
                                    <Lock
                                        className="auth-input-icon"
                                        size={19}
                                    />

                                    <input
                                        id="new-password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        placeholder="Enter new password"
                                        minLength={8}
                                        maxLength={128}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="auth-eye"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <div className="auth-field">
                                <label htmlFor="confirm-password">
                                    Confirm Password
                                </label>

                                <div className="auth-input-wrap">
                                    <Lock
                                        className="auth-input-icon"
                                        size={19}
                                    />

                                    <input
                                        id="confirm-password"
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                        }
                                        placeholder="Confirm new password"
                                        minLength={8}
                                        maxLength={128}
                                        required
                                    />
                                </div>
                            </div>

                            {message && (
                                <p className="auth-message" role="alert">
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="auth-submit"
                                disabled={loading}
                            >
                                {loading ? 'Updating...' : 'Reset Password'}
                                {!loading && <ArrowRight size={19} />}
                            </button>

                        </form>
                    )}

                    {!success && !token && (
                        <p className="auth-message" role="alert">
                            Reset token is missing. Please request a new link.
                        </p>
                    )}

                    {success && (
                        <>
                            <p className="auth-message" role="status">
                                {message}
                            </p>

                            <button
                                type="button"
                                className="auth-submit"
                                onClick={() => {
                                    window.location.href = '/'
                                }}
                            >
                                Go to Login <ArrowRight size={19} />
                            </button>
                        </>
                    )}

                </div>

                <footer className="auth-footer">
                    © 2026 AuthFlow. All rights reserved.
                </footer>

            </section>
        </main>
    )
}

export default ResetPassword
