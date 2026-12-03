import { useState, FormEvent } from "react";
import { BoALogo, BOA_RED, BOA_BLUE } from "../components/BoALogo";
import { VALID_USERNAME, VALID_PASSWORD } from "../App";

interface LoginPageProps {
  onSuccess: (username: string) => void;
}

export function LoginPage({ onSuccess }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saveOnlineId, setSaveOnlineId] = useState(true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Simulate a network request
    setTimeout(() => {
      if (username.trim() === VALID_USERNAME && password === VALID_PASSWORD) {
        onSuccess(username.trim());
      } else {
        setError(
          "We couldn't match the Online ID and Passcode you entered. Please try again."
        );
        setLoading(false);
      }
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f5f5f5" }}>
      {/* Top thin red bar */}
      <div className="h-1" style={{ backgroundColor: BOA_RED }} />
      {/* Top blue nav */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <BoALogo size="md" />
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-700 hover:underline" style={{ color: BOA_BLUE }}>
              Contact Us
            </a>
            <a href="#" className="text-gray-700 hover:underline" style={{ color: BOA_BLUE }}>
              Help &amp; Support
            </a>
            <a href="#" className="text-gray-700 hover:underline" style={{ color: BOA_BLUE }}>
              Locations
            </a>
            <a href="#" className="text-gray-700 hover:underline" style={{ color: BOA_BLUE }}>
              En Español
            </a>
          </div>
        </div>
      </header>

      {/* Hero area */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-12 items-start">
          {/* Left marketing panel */}
          <div className="hidden md:block">
            <h1
              className="text-3xl font-normal mb-6 leading-tight"
              style={{ color: BOA_BLUE, fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              What would you like the power to do?
            </h1>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Securely manage your Bank of America accounts, transfer funds, pay bills, and
              monitor your finances — all in one place.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 items-center justify-center rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: BOA_RED }}
                >
                  ✓
                </span>
                <span>Check balances for your checking, savings, and investment accounts</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 items-center justify-center rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: BOA_RED }}
                >
                  ✓
                </span>
                <span>Transfer money between accounts or send money with Zelle®</span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 items-center justify-center rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: BOA_RED }}
                >
                  ✓
                </span>
                <span>Deposit checks from your phone and pay bills online</span>
              </li>
            </ul>

            <div
              className="mt-10 rounded-lg p-6 border"
              style={{
                borderColor: "#d6d6d6",
                background: "linear-gradient(to bottom right, #ffffff, #f0f4fa)",
              }}
            >
              <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">
                Security reminder
              </div>
              <p className="text-sm text-gray-700">
                Bank of America will never ask you to provide your Social Security number,
                ATM/debit card PIN or Online Banking Passcode via email or text message.
              </p>
            </div>
          </div>

          {/* Right login card */}
          <div>
            <div
              className="bg-white rounded-md shadow-lg border border-gray-200 overflow-hidden"
              style={{ borderTop: `4px solid ${BOA_BLUE}` }}
            >
              <div className="px-8 pt-8 pb-2">
                <h2
                  className="text-2xl mb-1"
                  style={{ color: BOA_BLUE, fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  Sign In
                </h2>
                <p className="text-sm text-gray-600">to Online Banking</p>
              </div>

              <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
                {error && (
                  <div
                    className="rounded-sm p-3 text-sm border"
                    style={{
                      borderColor: BOA_RED,
                      backgroundColor: "#fdecef",
                      color: BOA_RED,
                    }}
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="online-id" className="block text-sm font-medium text-gray-700 mb-1.5">
                    Online ID
                  </label>
                  <input
                    id="online-id"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 border border-gray-400 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-900 text-base"
                    placeholder="Enter your Online ID"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="passcode" className="block text-sm font-medium text-gray-700">
                      Passcode
                    </label>
                    <button
                      type="button"
                      className="text-xs hover:underline"
                      style={{ color: BOA_BLUE }}
                    >
                      Forgot Passcode?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="passcode"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 pr-16 border border-gray-400 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-900 text-base"
                      placeholder="Enter your Passcode"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium uppercase tracking-wide hover:underline"
                      style={{ color: BOA_BLUE }}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    id="save-id"
                    type="checkbox"
                    checked={saveOnlineId}
                    onChange={(e) => setSaveOnlineId(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-400 text-blue-900 focus:ring-blue-800"
                  />
                  <label htmlFor="save-id" className="ml-2 text-sm text-gray-700">
                    Save Online ID
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-sm text-white font-semibold text-base transition-colors disabled:opacity-60"
                  style={{ backgroundColor: BOA_RED }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c4102d")}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = BOA_RED)}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </button>

                <div className="pt-2 border-t border-gray-200 text-center">
                  <button
                    type="button"
                    className="text-sm hover:underline"
                    style={{ color: BOA_BLUE }}
                  >
                    Enroll in Online Banking
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2 text-xs text-gray-500">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  <span>We use industry-standard encryption to protect your information.</span>
                </div>
              </form>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <a href="#" className="rounded-sm bg-white border border-gray-200 p-3 hover:border-gray-400">
                <div className="text-xs font-medium" style={{ color: BOA_BLUE }}>
                  Mobile Banking
                </div>
                <div className="text-[11px] text-gray-500 mt-1">Bank on the go</div>
              </a>
              <a href="#" className="rounded-sm bg-white border border-gray-200 p-3 hover:border-gray-400">
                <div className="text-xs font-medium" style={{ color: BOA_BLUE }}>
                  Zelle®
                </div>
                <div className="text-[11px] text-gray-500 mt-1">Send &amp; receive money</div>
              </a>
              <a href="#" className="rounded-sm bg-white border border-gray-200 p-3 hover:border-gray-400">
                <div className="text-xs font-medium" style={{ color: BOA_BLUE }}>
                  Credit Cards
                </div>
                <div className="text-[11px] text-gray-500 mt-1">Explore offers</div>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-600">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Security</a>
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Careers</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Bank of America Corporation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
