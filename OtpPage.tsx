import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from "react";
import { BoALogo, BOA_RED, BOA_BLUE } from "../components/BoALogo";
import { ACCEPTED_OTPS } from "../App";

interface OtpPageProps {
  username: string;
  maskedUser: string;
  onSuccess: () => void;
  onBack: () => void;
}

export function OtpPage({ username, maskedUser, onSuccess, onBack }: OtpPageProps) {
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastFour] = useState(() => {
    // Generate a realistic pseudo phone number from username for display
    return "(•••) •••-" + (4200 + (username.length * 7) % 7999).toString();
  });
  const [method, setMethod] = useState<"text" | "call" | "app">("text");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const newCode = [...code];
    newCode[index] = digit;
    setCode(newCode);
    setError("");
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      e.preventDefault();
      setCode(pasted.split(""));
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entered = code.join("");
    if (entered.length < 6) {
      setError("Please enter the full 6-digit authorization code.");
      return;
    }
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (ACCEPTED_OTPS.includes(entered)) {
        onSuccess();
      } else {
        setError(
          "The authorization code you entered is incorrect. Please try again or request a new code."
        );
        setLoading(false);
      }
    }, 1200);
  };

  const handleResend = () => {
    setCode(["", "", "", "", "", ""]);
    setError("");
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f5f5f5" }}>
      <div className="h-1" style={{ backgroundColor: BOA_RED }} />
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <BoALogo size="sm" />
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-600">Online ID: <span className="font-semibold text-gray-900">{maskedUser}</span></span>
            <button
              onClick={onBack}
              className="text-sm hover:underline"
              style={{ color: BOA_BLUE }}
            >
              Cancel &amp; Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-start justify-center py-10 px-4">
        <div className="w-full max-w-lg bg-white rounded-md shadow-lg border border-gray-200 overflow-hidden"
             style={{ borderTop: `4px solid ${BOA_BLUE}` }}>
          <div className="px-8 pt-8 pb-4">
            <div className="flex items-center justify-center mb-4">
              <div
                className="h-12 w-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#e8edf5" }}
              >
                <svg className="h-6 w-6" style={{ color: BOA_BLUE }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
            </div>
            <h2
              className="text-2xl text-center"
              style={{ color: BOA_BLUE, fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              2-Step Verification
            </h2>
            <p className="text-center text-sm text-gray-600 mt-2">
              For your security, please verify your identity to continue.
            </p>
          </div>

          <div className="px-8 pb-6">
            <div className="rounded-sm border border-gray-200 bg-gray-50 p-4 mb-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                We're sending your code to:
              </div>
              <div className="flex gap-3 items-start">
                {method === "text" && (
                  <svg className="h-5 w-5 mt-0.5" style={{ color: BOA_BLUE }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M12 18h.01" />
                  </svg>
                )}
                {method === "call" && (
                  <svg className="h-5 w-5 mt-0.5" style={{ color: BOA_BLUE }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" />
                  </svg>
                )}
                {method === "app" && (
                  <svg className="h-5 w-5 mt-0.5" style={{ color: BOA_BLUE }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                )}
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {method === "text" && <>Text message to mobile phone ending in <span className="font-semibold">{lastFour}</span></>}
                    {method === "call" && <>Automated voice call to {lastFour}</>}
                    {method === "app" && <>Bank of America Mobile Banking app</>}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {method === "app"
                      ? "Check your device for a push notification."
                      : "Your 6-digit code should arrive within 1–2 minutes. Message and data rates may apply."}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mb-6 text-xs">
              <button
                type="button"
                onClick={() => setMethod("text")}
                className={`flex-1 py-2 rounded-sm border font-medium ${method === "text" ? "text-white" : "text-gray-700"}`}
                style={method === "text" ? { backgroundColor: BOA_BLUE, borderColor: BOA_BLUE } : { borderColor: "#d1d5db" }}
              >
                Text me
              </button>
              <button
                type="button"
                onClick={() => setMethod("call")}
                className={`flex-1 py-2 rounded-sm border font-medium ${method === "call" ? "text-white" : "text-gray-700"}`}
                style={method === "call" ? { backgroundColor: BOA_BLUE, borderColor: BOA_BLUE } : { borderColor: "#d1d5db" }}
              >
                Call me
              </button>
              <button
                type="button"
                onClick={() => setMethod("app")}
                className={`flex-1 py-2 rounded-sm border font-medium ${method === "app" ? "text-white" : "text-gray-700"}`}
                style={method === "app" ? { backgroundColor: BOA_BLUE, borderColor: BOA_BLUE } : { borderColor: "#d1d5db" }}
              >
                Use Mobile App
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                Enter your 6-digit authorization code
              </label>
              <div className="flex justify-between gap-2 mb-4">
                {code.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => setDigit(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onPaste={handlePaste}
                    className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-semibold border-2 rounded-sm focus:outline-none"
                    style={{
                      borderColor: digit ? BOA_BLUE : "#c5c5c5",
                      color: BOA_BLUE,
                    }}
                  />
                ))}
              </div>

              {error && (
                <div
                  className="rounded-sm p-3 text-sm border mb-4"
                  style={{
                    borderColor: BOA_RED,
                    backgroundColor: "#fdecef",
                    color: BOA_RED,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-sm text-white font-semibold text-base transition-colors disabled:opacity-60"
                style={{ backgroundColor: BOA_RED }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c4102d")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = BOA_RED)}
              >
                {loading ? "Verifying..." : "Verify & Continue"}
              </button>

              <div className="mt-4 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={handleResend}
                  className="hover:underline"
                  style={{ color: BOA_BLUE }}
                >
                  Send a new code
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="hover:underline text-gray-600"
                >
                  Use a different verification method
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Bank of America Corporation. All rights reserved.</p>
          <p className="mt-1">
            If you did not initiate this request, please call us immediately at 1.800.432.1000.
          </p>
        </div>
      </footer>
    </div>
  );
}
