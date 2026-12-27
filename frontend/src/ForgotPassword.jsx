
import { useState } from 'react'
import {
    ShieldCheck,
    Mail,
    ArrowLeft,
    Send,
    CheckCircle2
} from 'lucide-react'
import './AuthFlow.css'

function ForgotPassword({ onLogin }) {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!email.trim()) {
            setMessage('Please enter your registered email address.')
            return
        }

        setMessage('Password recovery will be connected with the backend.')
    }

    return (
        <main className="auth-page">
            <section className="auth-container">

                <header className="auth-brand">
                    <div className="auth-logo">
                        <ShieldCheck size={30} />
                    </div>

                    <h1>
                        Auth<span>Flow</span>
                    </h1>

                    <p>Secure access. Simple experience.</p>
                </header>

                <div className="auth-card">

                    <div className="auth-heading">

                        <div className="forgot-icon">
                            <Mail size={28} />
                        </div>

                        <span className="auth-eyebrow">
                            ACCOUNT RECOVERY
                        </span>

                        <h2>Forgot Password?</h2>

                        <p>
                            Don't worry! Enter your registered email address.
                            We'll help you recover your account.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">

                        <div className="auth-field">

                            <label htmlFor="forgot-email">
                                Email Address
                            </label>

                            <div className="auth-input-wrap">

                                <Mail
                                    className="auth-input-icon"
                                    size={19}
                                />

                                <input
                                    id="forgot-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                />

                            </div>

                        </div>

                        {message && (
                            <p className="auth-message" role="status">
                                {message}
                            </p>
                        )}

                        <button type="submit" className="auth-submit">
                            <Send size={18} />
                            Send Recovery Link
                        </button>

                    </form>

                    <div className="forgot-security">
                        <CheckCircle2 size={16} />
                        Your account security is our priority.
                    </div>

                    {/* Back to Login Button */}
                    <button
                        type="button"
                        onClick={onLogin}
                        className="forgot-back"
                    >
                        <ArrowLeft size={18} />
                        Back to Login
                    </button>

                </div>

                <footer className="auth-footer">
                    © 2026 AuthFlow. All rights reserved.
                </footer>

            </section>
        </main>
    )
}

export default ForgotPassword
