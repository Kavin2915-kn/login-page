
import {
    ShieldCheck,
    Mail,
    LogOut,
    UserRound,
    Fingerprint,
    CheckCircle,
    CalendarCheck
} from 'lucide-react'

import './AuthFlow.css'

function Dashboard({ user, onLogout }) {
    const isActive = user?.is_active === true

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
                            USER DASHBOARD
                        </span>

                        <h2>
                            Welcome, {user?.full_name || 'User'}!
                        </h2>

                        <p>Your account overview and security details.</p>
                    </div>

                    <div className="auth-options">
                        <span className="auth-secure">
                            <ShieldCheck size={17} />
                            Secure Account
                        </span>
                    </div>

                    <div className="auth-field">
                        <label>Full Name</label>

                        <div className="auth-input-wrap">
                            <UserRound
                                className="auth-input-icon"
                                size={19}
                            />

                            <input
                                type="text"
                                value={user?.full_name || ''}
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label>Email Address</label>

                        <div className="auth-input-wrap">
                            <Mail
                                className="auth-input-icon"
                                size={19}
                            />

                            <input
                                type="email"
                                value={user?.email || ''}
                                readOnly
                            />
                        </div>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '12px',
                        margin: '20px 0'
                    }}>

                        <div style={{
                            padding: '15px',
                            border: '1px solid #e5e7eb',
                            borderRadius: '12px'
                        }}>
                            <Fingerprint size={21} color="#6366f1" />

                            <p style={{
                                fontSize: '12px',
                                color: '#6b7280',
                                margin: '8px 0 4px'
                            }}>
                                Account ID
                            </p>

                            <strong>#{user?.id ?? 'N/A'}</strong>
                        </div>

                        <div style={{
                            padding: '15px',
                            border: '1px solid #e5e7eb',
                            borderRadius: '12px'
                        }}>
                            <CheckCircle
                                size={21}
                                color={isActive ? '#16a34a' : '#dc2626'}
                            />

                            <p style={{
                                fontSize: '12px',
                                color: '#6b7280',
                                margin: '8px 0 4px'
                            }}>
                                Account Status
                            </p>

                            <strong style={{
                                color: isActive ? '#16a34a' : '#dc2626'
                            }}>
                                {isActive ? 'Active' : 'Inactive'}
                            </strong>
                        </div>

                    </div>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '13px',
                        background: '#f0fdf4',
                        borderRadius: '10px',
                        marginBottom: '20px'
                    }}>
                        <CalendarCheck size={20} color="#16a34a" />

                        <span style={{
                            fontSize: '13px',
                            color: '#166534'
                        }}>
                            Your login session is authenticated.
                        </span>
                    </div>

                    <button
                        type="button"
                        className="auth-submit"
                        onClick={onLogout}
                    >
                        Logout <LogOut size={19} />
                    </button>

                </div>

                <footer className="auth-footer">
                    © 2026 AuthFlow. All rights reserved.
                </footer>

            </section>
        </main>
    )
}

export default Dashboard
