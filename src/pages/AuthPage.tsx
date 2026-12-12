import { FormEvent, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/FormField";

function getErrorMessage(error: unknown): string {
  const responseMessage = (error as { response?: { data?: { error?: string } } })
    .response?.data?.error;
  return responseMessage ?? "We couldn't complete that request. Please try again.";
}

function getSafeReturnPath(value: unknown): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  try {
    const target = new URL(value, window.location.origin);
    if (target.origin !== window.location.origin) return undefined;
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return undefined;
  }
}

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const { status, user, login, register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (status === "authenticated" && user) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const authenticatedUser = isRegister
        ? await register(name, email, password)
        : await login(email, password);
      notify(isRegister ? "Your Velora account is ready." : "Welcome back to Velora.", "success");

      const redirectPath = (location.state as { from?: { pathname?: string } } | null)
        ?.from?.pathname;
      const safeRedirect = getSafeReturnPath(redirectPath);
      navigate(
        safeRedirect ?? (authenticatedUser.role === "admin" ? "/admin" : "/dashboard"),
        { replace: true }
      );
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-premium">
      {/* Left Side - Premium Visual Composition */}
      <div className="auth-premium__left">
        <div className="auth-premium__left-content">
          {/* Decorative Background Elements */}
          <div className="auth-premium__decoration auth-premium__decoration--1"></div>
          <div className="auth-premium__decoration auth-premium__decoration--2"></div>
          <div className="auth-premium__decoration auth-premium__decoration--3"></div>

          {/* Logo */}
          <div className="auth-premium__logo-section">
            <img
              src="/assests/branding/velora-logo.png"
              alt="Velora"
              className="auth-premium__logo"
            />
          </div>

          {/* Main Visual - Gift Boxes */}
          <div className="auth-premium__visual">
            {/* Large Gift Box */}
            <div className="auth-premium__gift-box auth-premium__gift-box--large">
              <div className="auth-premium__box-body">
                <img
                  src="/assests/branding/hamper-box.png"
                  alt="Premium Gift Hamper"
                  className="auth-premium__hamper-image"
                />
              </div>
              <div className="auth-premium__ribbon-wrapper">
                <img
                  src="/assests/branding/hamper-ribbon.png"
                  alt=""
                  className="auth-premium__ribbon"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Floating Gift Cards */}
            <div className="auth-premium__gift-card auth-premium__gift-card--1">
              <div className="auth-premium__card-icon">🎁</div>
              <p>Curated Gifts</p>
            </div>
            <div className="auth-premium__gift-card auth-premium__gift-card--2">
              <div className="auth-premium__card-icon">✨</div>
              <p>Premium Quality</p>
            </div>
            <div className="auth-premium__gift-card auth-premium__gift-card--3">
              <div className="auth-premium__card-icon">💝</div>
              <p>Personalized</p>
            </div>
          </div>

          {/* Tagline */}
          <div className="auth-premium__tagline">
            <p className="auth-premium__tagline-text">
              "Thoughtful gifts, beautifully curated for every corporate occasion"
            </p>
            <div className="auth-premium__tagline-accent"></div>
          </div>

          {/* Features List */}
          <div className="auth-premium__features">
            <div className="auth-premium__feature">
              <span className="auth-premium__feature-icon">✓</span>
              <span>AI-Powered Recommendations</span>
            </div>
            <div className="auth-premium__feature">
              <span className="auth-premium__feature-icon">✓</span>
              <span>Custom Hamper Design</span>
            </div>
            <div className="auth-premium__feature">
              <span className="auth-premium__feature-icon">✓</span>
              <span>Instant Quotations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Premium Form */}
      <div className="auth-premium__right">
        <div className="auth-premium__form-container">
          {/* Mobile Logo */}
          <Link to="/" className="auth-premium__mobile-logo">
            <img
              src="/assests/branding/velora-logo.png"
              alt="Velora"
              height="40"
            />
          </Link>

          {/* Form Header */}
          <div className="auth-premium__form-header">
            <div className="auth-premium__form-badge">
              {isRegister ? "NEW ACCOUNT" : "SIGN IN"}
            </div>
            <h1 className="auth-premium__form-title">
              {isRegister ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="auth-premium__form-subtitle">
              {isRegister
                ? "Start curating premium corporate gifts for your team"
                : "Access your gifting workspace"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="auth-premium__alert auth-premium__alert--error" role="alert">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form className="auth-premium__form" onSubmit={handleSubmit} noValidate>
            {isRegister && (
              <div className="auth-premium__form-group">
                <label htmlFor="account-name" className="auth-premium__label">
                  Full Name
                </label>
                <input
                  id="account-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder="John Doe"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="auth-premium__input"
                />
              </div>
            )}

            <div className="auth-premium__form-group">
              <label htmlFor="account-email" className="auth-premium__label">
                Work Email
              </label>
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="auth-premium__input"
              />
            </div>

            <div className="auth-premium__form-group">
              <div className="auth-premium__label-row">
                <label htmlFor="account-password" className="auth-premium__label">
                  Password
                </label>
                {!isRegister && (
                  <Link to="#" className="auth-premium__forgot-link">
                    Forgot?
                  </Link>
                )}
              </div>
              <div className="auth-premium__password-wrapper">
                <input
                  id="account-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  minLength={isRegister ? 8 : 1}
                  maxLength={72}
                  required
                  placeholder={isRegister ? "At least 8 characters" : "Enter your password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="auth-premium__input"
                />
                <button
                  type="button"
                  className="auth-premium__password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={0}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"></path>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
              </div>
              {isRegister && (
                <p className="auth-premium__hint">Use at least 8 characters for security</p>
              )}
            </div>

            {isRegister && (
              <div className="auth-premium__terms">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  I agree to the <Link to="#">Terms of Service</Link> and{" "}
                  <Link to="#">Privacy Policy</Link>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="auth-premium__submit-btn"
            >
              {submitting ? (
                <>
                  <span className="auth-premium__spinner"></span>
                  Processing...
                </>
              ) : isRegister ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-premium__divider">
            <span>or</span>
          </div>

          {!isRegister && (
            <section className="auth-premium__admin-credentials" aria-label="Prototype admin login credentials">
              <p className="auth-premium__admin-credentials-title">Prototype admin login</p>
              <div>
                <span>Email</span>
                <code>velora.admin.2026@velora.test</code>
              </div>
              <div>
                <span>Password</span>
                <code>ieRGtMflCg7ukf8dvxTTXHhalt903Z4X</code>
              </div>
            </section>
          )}

          {/* Social Login (Optional) */}
          <div className="auth-premium__social">
            <button type="button" className="auth-premium__social-btn" title="Sign in with Google">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </button>
            <button type="button" className="auth-premium__social-btn" title="Sign in with Microsoft">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z"/>
              </svg>
            </button>
          </div>

          {/* Footer */}
          <div className="auth-premium__footer">
            <p>
              {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
              <Link to={isRegister ? "/login" : "/register"} className="auth-premium__link">
                {isRegister ? "Sign in here" : "Create one now"}
              </Link>
            </p>
            <Link to="/" className="auth-premium__back-link">
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
