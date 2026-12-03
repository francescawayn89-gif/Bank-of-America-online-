import { useState } from "react";
import { BoALogo, BOA_RED, BOA_BLUE } from "../components/BoALogo";
import { ACCOUNT_BALANCE } from "../App";

interface DashboardProps {
  username: string;
  onSignOut: () => void;
}

const formatCurrency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

interface Transaction {
  id: string;
  date: string;
  pending?: boolean;
  description: string;
  category: string;
  amount: number;
  type: "debit" | "credit";
}

const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: "tx1",
    date: "Today",
    pending: true,
    description: "Zelle® payment from Paul M.",
    category: "Transfers",
    amount: 2500.00,
    type: "credit",
  },
  {
    id: "tx2",
    date: "Today",
    description: "Starbucks Coffee #1245",
    category: "Food & Dining",
    amount: 6.75,
    type: "debit",
  },
  {
    id: "tx3",
    date: "Yesterday",
    pending: true,
    description: "Target Stores T-2541",
    category: "Shopping",
    amount: 142.38,
    type: "debit",
  },
  {
    id: "tx4",
    date: "Yesterday",
    description: "Payroll Deposit - Employer Inc.",
    category: "Income",
    amount: 8450.00,
    type: "credit",
  },
  {
    id: "tx5",
    date: "11/28/2025",
    description: "Shell Gas Station",
    category: "Auto & Transport",
    amount: 58.22,
    type: "debit",
  },
  {
    id: "tx6",
    date: "11/27/2025",
    description: "Netflix.com",
    category: "Entertainment",
    amount: 17.99,
    type: "debit",
  },
  {
    id: "tx7",
    date: "11/26/2025",
    description: "Whole Foods Market",
    category: "Groceries",
    amount: 87.44,
    type: "debit",
  },
];

const ACCOUNTS = [
  {
    name: "Adv Plus Banking",
    number: "••••4821",
    type: "Checking",
    balance: 32847.62,
    available: 32847.62,
  },
  {
    name: "Rewards Money Market Savings",
    number: "••••9134",
    type: "Savings",
    balance: 187230.52,
    available: 187230.52,
  },
  {
    name: "Merrill Edge Individual Brokerage",
    number: "••••7760",
    type: "Investment",
    balance: 295535.00,
    available: 295535.00,
  },
];

export function Dashboard({ username, onSignOut }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"accounts" | "transfers" | "pay" | "rewards">("accounts");
  const [showBalance, setShowBalance] = useState(true);

  // Display name: TimothyandPaul → "Timothy and Paul"
  const displayName = username
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (c) => c.toUpperCase());

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f3f3f3" }}>
      {/* Red top accent */}
      <div className="h-1" style={{ backgroundColor: BOA_RED }} />

      {/* Top nav */}
      <header className="shadow-sm" style={{ backgroundColor: BOA_BLUE }}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-3">
            <BoALogo variant="white" size="sm" />
            <div className="hidden md:flex items-center gap-5 text-white text-sm">
              <a href="#" className="hover:opacity-90 font-medium">Help &amp; Support</a>
              <a href="#" className="hover:opacity-90 font-medium">Locations</a>
              <span className="flex items-center gap-2 border-l border-blue-700 pl-5">
                <div className="h-7 w-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-semibold">
                  {displayName[0]}
                </div>
                <span className="text-sm">{displayName}</span>
              </span>
              <button
                onClick={onSignOut}
                className="text-sm border border-white/40 px-3 py-1 rounded-sm hover:bg-white/10"
              >
                Sign out
              </button>
            </div>
            <button onClick={onSignOut} className="md:hidden text-white text-sm border border-white/40 px-3 py-1 rounded-sm">
              Sign out
            </button>
          </div>
        </div>
      </header>

      {/* Secondary red nav */}
      <div className="hidden md:block" style={{ backgroundColor: BOA_RED }}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <nav className="flex">
            {[
              { id: "accounts", label: "Accounts" },
              { id: "transfers", label: "Transfers" },
              { id: "pay", label: "Pay &amp; Transfer" },
              { id: "rewards", label: "Rewards &amp; Deals" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                className={`px-5 py-3 text-sm font-medium text-white border-b-4 transition-colors ${
                  activeTab === item.id ? "border-white" : "border-transparent hover:bg-white/10"
                }`}
                dangerouslySetInnerHTML={{ __html: item.label }}
              />
            ))}
          </nav>
        </div>
      </div>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6">
        {/* Greeting & total balance */}
        <section className="mb-6">
          <h1
            className="text-3xl font-normal mb-2"
            style={{ color: BOA_BLUE, fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            {greeting}, {displayName}
          </h1>
          <p className="text-sm text-gray-600 mb-4">
            Welcome to your Online Banking dashboard. Last login: Today at{" "}
            {new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} from a
            recognized device.
          </p>

          <div
            className="rounded-md p-6 shadow-sm border border-gray-200 bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            style={{ borderLeft: `4px solid ${BOA_BLUE}` }}
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="text-sm uppercase tracking-wide text-gray-500 font-medium">
                  Total available balance
                </span>
                <button
                  onClick={() => setShowBalance((v) => !v)}
                  className="text-xs font-medium"
                  style={{ color: BOA_BLUE }}
                >
                  {showBalance ? "Hide" : "Show"}
                </button>
              </div>
              <div
                className="text-4xl sm:text-5xl font-light mt-2 tracking-tight"
                style={{ color: BOA_BLUE }}
              >
                {showBalance ? formatCurrency(ACCOUNT_BALANCE) : "$•••••••"}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                Across {ACCOUNTS.length} linked accounts
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                className="px-4 py-2 rounded-sm text-white text-sm font-semibold"
                style={{ backgroundColor: BOA_RED }}
              >
                Transfer Money
              </button>
              <button
                className="px-4 py-2 rounded-sm text-sm font-semibold border"
                style={{ borderColor: BOA_BLUE, color: BOA_BLUE }}
              >
                Pay Bills
              </button>
              <button
                className="px-4 py-2 rounded-sm text-sm font-semibold border"
                style={{ borderColor: BOA_BLUE, color: BOA_BLUE }}
              >
                Deposit Check
              </button>
            </div>
          </div>
        </section>

        {/* Accounts grid */}
        <section className="grid lg:grid-cols-3 gap-4 mb-6">
          {ACCOUNTS.map((acc) => (
            <div
              key={acc.number}
              className="bg-white rounded-md border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-xs uppercase tracking-wide text-gray-500 font-medium">
                    {acc.type}
                  </div>
                  <div className="text-base font-semibold mt-0.5" style={{ color: BOA_BLUE }}>
                    {acc.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">Account {acc.number}</div>
                </div>
                <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-xs text-gray-500">Available balance</div>
                <div className="text-2xl font-light mt-1" style={{ color: BOA_BLUE }}>
                  {showBalance ? formatCurrency(acc.balance) : "$••••"}
                </div>
              </div>
              <div className="mt-3 flex gap-2 text-xs" style={{ color: BOA_BLUE }}>
                <button className="hover:underline font-medium">Activity</button>
                <span className="text-gray-300">|</span>
                <button className="hover:underline font-medium">Statements</button>
                <span className="text-gray-300">|</span>
                <button className="hover:underline font-medium">Transfer</button>
              </div>
            </div>
          ))}
        </section>

        <section className="grid lg:grid-cols-3 gap-6">
          {/* Transactions */}
          <div className="lg:col-span-2 bg-white rounded-md border border-gray-200">
            <div className="p-5 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2
                  className="text-lg"
                  style={{ color: BOA_BLUE, fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  Recent transactions
                </h2>
                <p className="text-xs text-gray-500">
                  Your latest account activity across all accounts
                </p>
              </div>
              <button
                className="text-sm font-medium hover:underline"
                style={{ color: BOA_BLUE }}
              >
                View all
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {RECENT_TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold"
                      style={{
                        backgroundColor: tx.type === "credit" ? "#e6f3e9" : "#e8edf5",
                        color: tx.type === "credit" ? "#1e7d35" : BOA_BLUE,
                      }}
                    >
                      {tx.type === "credit" ? "↓" : "↑"}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate flex items-center gap-2">
                        <span className="truncate">{tx.description}</span>
                        {tx.pending && (
                          <span
                            className="text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.5 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: "#fff3cd", color: "#856404" }}
                          >
                            Pending
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {tx.category} · {tx.date}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`text-sm font-semibold tabular-nums ${
                      tx.type === "credit" ? "" : ""
                    }`}
                    style={{ color: tx.type === "credit" ? "#1e7d35" : "#333" }}
                  >
                    {tx.type === "credit" ? "+" : "−"}
                    {formatCurrency(tx.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions / messages */}
          <aside className="space-y-4">
            <div
              className="bg-white rounded-md border border-gray-200 p-5"
              style={{ borderTop: `3px solid ${BOA_RED}` }}
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: BOA_BLUE }}>
                Keep your info safe
              </h3>
              <p className="text-sm text-gray-700 mt-2">
                We'll never call, email, or text you to request codes or passwords. If you get
                such a request, it's a scam.
              </p>
              <a href="#" className="text-sm font-medium mt-3 inline-block hover:underline" style={{ color: BOA_BLUE }}>
                Learn more about security →
              </a>
            </div>

            <div className="bg-white rounded-md border border-gray-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: BOA_BLUE }}>
                FICO® Score
              </h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="text-4xl font-light" style={{ color: "#1e7d35" }}>784</div>
                <div>
                  <div className="text-xs text-gray-500">Updated Nov 24</div>
                  <div className="text-xs font-medium" style={{ color: "#1e7d35" }}>Exceptional</div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 rounded-sm text-sm font-semibold border" style={{ borderColor: BOA_BLUE, color: BOA_BLUE }}>
                View full score
              </button>
            </div>

            <div className="bg-white rounded-md border border-gray-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: BOA_BLUE }}>
                Quick actions
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Zelle®",
                  "Bill Pay",
                  "Alerts",
                  "Statements",
                  "Order checks",
                  "Customer service",
                ].map((a) => (
                  <button
                    key={a}
                    className="text-xs py-2 px-2 border border-gray-200 rounded-sm hover:border-gray-400 hover:bg-gray-50 text-gray-700"
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Footer message */}
        <div className="mt-8 bg-white rounded-md border border-gray-200 p-5 text-center">
          <p className="text-sm text-gray-600">
            Need help? Call us at <span className="font-semibold" style={{ color: BOA_BLUE }}>1.800.432.1000</span> or{" "}
            <a href="#" className="hover:underline font-medium" style={{ color: BOA_BLUE }}>schedule an appointment</a>.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 border-t border-gray-200 mt-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-600">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Security</a>
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Careers</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Advertising Practices</a>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500 leading-relaxed px-4">
            Investment and insurance products offered through Merrill Lynch, Pierce, Fenner &amp; Smith
            Incorporated (MLPF&amp;S) and Bank of America, N.A. are: <span className="font-semibold">NOT FDIC INSURED · NO
            BANK GUARANTEE · MAY LOSE VALUE</span>. © {new Date().getFullYear()} Bank of America
            Corporation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
