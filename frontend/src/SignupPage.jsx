
import { useState } from 'react'
import {
    ShieldCheck,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    CheckCircle2
} from 'lucide-react'
import './AuthFlow.css'

function SignupPage({ onLogin }) {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [message, setMessage] = useState('')
    const [accepted, setAccepted] = useState(false)

    const handleSignup = (e) => {
        e.preventDefault()

        const form = e.currentTarget
        const data = new FormData(form)

        const name = data.get('name').trim()
        const email = data.get('email').trim()
        const password = data.get('password')
        const confirmPassword = data.get('confirmPassword')

        if (!name || !email || !password || !confirmPassword) {
            setMessage('Please fill in all fields.')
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

        if (!accepted) {
            setMessage('Please accept the Terms and Conditions.')
            return
        }

        setMessage('Signup form is working! Backend registration will be connected next.')
    }

    return (
        <main className="auth-page">
            <section className="auth-container">

                {/* Brand */}
                <header className="auth-brand">
                    <div className="auth-logo">
                        <ShieldCheck size={30} />
                    </div>

                    <h1>
                        Auth<span>Flow</span>
                    </h1>

                    <p>Secure access. Simple experience.</p>
                </header>

                {/* Signup Card */}
                <div className="auth-card">

                    <div className="auth-heading">
                        <span className="auth-eyebrow">GET STARTED</span>

                        <h2>Create your account</h2>

                        <p>Join AuthFlow and experience secure access.</p>
                    </div>

                    <form onSubmit={handleSignup} className="auth-form">

                        {/* Full Name */}
                        <div className="auth-field">
                            <label htmlFor="signup-name">Full Name</label>

                            <div className="auth-input-wrap">
                                <User className="auth-input-icon" size={19} />

                                <input
                                    id="signup-name"
                                    type="text"
                                    name="name"
                                    required
                                    minLength={2}
                                    placeholder="Enter your full name"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="auth-field">
                            <label htmlFor="signup-email">Email Address</label>

                            <div className="auth-input-wrap">
                                <Mail className="auth-input-icon" size={19} />

                                <input
                                    id="signup-email"
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="auth-field">
                            <label htmlFor="signup-password">Password</label>

                            <div className="auth-input-wrap">
                                <Lock className="auth-input-icon" size={19} />

                                <input
                                    id="signup-password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    required
                                    minLength={8}
                                    placeholder="Minimum 8 characters"
                                />

                                <button
                                    type="button"
                                    className="auth-eye"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="auth-field">
                            <label htmlFor="confirm-password">
                                Confirm Password
                            </label>

                            <div className="auth-input-wrap">
                                <Lock className="auth-input-icon" size={19} />

                                <input
                                    id="confirm-password"
                                    type={showConfirm ? 'text' : 'password'}
                                    name="confirmPassword"
                                    required
                                    minLength={8}
                                    placeholder="Re-enter your password"
                                />

                                <button
                                    type="button"
                                    className="auth-eye"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    aria-label="Toggle confirm password visibility"
                                >
                                    {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <label className="auth-checkbox signup-terms">
                            <input
                                type="checkbox"
                                checked={accepted}
                                onChange={(e) => setAccepted(e.target.checked)}
                            />

                            <span>
                                I agree to the Terms of Service and Privacy Policy.
                            </span>
                        </label>

                        {/* Message */}
                        {message && (
                            <p className="auth-message" role="status">
                                {message}
                            </p>
                        )}

                        {/* Create Account */}
                        <button type="submit" className="auth-submit">
                            Create Account
                            <ArrowRight size={19} />
                        </button>

                    </form>

                    {/* Security Info */}
                    <div className="signup-security">
                        <CheckCircle2 size={16} />
                        Your information is protected with secure authentication.
                    </div>

                    {/* Login Link */}
                    <p className="auth-signup">
                        Already have an account?

                        <button type="button" onClick={onLogin}>
                            Sign In
                        </button>
                    </p>

                </div>

                <footer className="auth-footer">
                    © 2026 AuthFlow. All rights reserved.
                </footer>

            </section>
        </main>
    )
}

export default SignupPage
