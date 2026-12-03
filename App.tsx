import { useState } from "react";
import { LoginPage } from "./pages/LoginPage";
import { OtpPage } from "./pages/OtpPage";
import { Dashboard } from "./pages/Dashboard";

// Credentials
export const VALID_USERNAME = "TimothyandPaul";
export const VALID_PASSWORD = "Timothylovepaul2581$";
// Accepted 2-Step OTP Verification Codes
export const ACCEPTED_OTPS = ["426779", "925371", "368923", "257925", "489213", "123456"];
export const ACCOUNT_BALANCE = 515613.14;

type Step = "login" | "otp" | "dashboard";

export default function App() {
  const [step, setStep] = useState<Step>("login");
  const [username, setUsername] = useState("");
  const [maskedUser, setMaskedUser] = useState("");

  const handleLoginSuccess = (user: string) => {
    setUsername(user);
    // Create a masked version for display (e.g., "TimothyandPaul" -> show first 3 + last 2? We'll show online handle securely)
    setMaskedUser(user.length > 4 ? user.slice(0, 3) + "••••" + user.slice(-2) : user);
    setStep("otp");
  };

  const handleOtpSuccess = () => {
    setStep("dashboard");
  };

  const handleSignOut = () => {
    setStep("login");
    setUsername("");
    setMaskedUser("");
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {step === "login" && <LoginPage onSuccess={handleLoginSuccess} />}
      {step === "otp" && (
        <OtpPage
          username={username}
          maskedUser={maskedUser}
          onSuccess={handleOtpSuccess}
          onBack={() => setStep("login")}
        />
      )}
      {step === "dashboard" && (
        <Dashboard username={username} onSignOut={handleSignOut} />
      )}
    </div>
  );
}
