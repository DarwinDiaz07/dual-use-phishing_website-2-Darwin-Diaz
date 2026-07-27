import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { saveCredentials } from "~/functions/save-credentials";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Welcome to Outlier" },
      { name: "description", content: "Join Outlier — competitive pay, flexible schedule, help improve AI models." },
      { property: "og:title", content: "Welcome to Outlier" },
      { property: "og:description", content: "Join Outlier — competitive pay, flexible schedule, help improve AI models." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showPassword) {
      if (email.trim()) setShowPassword(true);
      return;
    }

    try {
      await saveCredentials({ data: { email, password } });
      toast.success("Credentials saved successfully");
      setEmail("");
      setPassword("");
      setShowPassword(false);
    } catch {
      toast.error("Failed to save credentials");
    }
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background:
          "radial-gradient(1350px 900px at 8% 12%, #e6b8c2 0%, rgba(230,184,194,0) 60%), radial-gradient(1350px 850px at 92% 18%, #4eb1cc 0%, rgba(168,212,224,0) 62%), #242424",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <div className="px-30 pt-6">
        <div className="text-white text-[28px] font-semibold tracking-tight">Outlier</div>
      </div>

      <div className="w-full flex justify-center pt-10 pb-24">
        <div
          className="rounded-[22px] p-[3px] animate-border-spin"
          style={{
            width: "1150px",
            maxWidth: "calc(100% - 48px)",
            background:
              "conic-gradient(from var(--border-angle), #d89aa4, #8a6d8f, #3b8ea6, #d89aa4)",
          }}
        >
          <div
            className="rounded-[21px] px-14 py-14"
            style={{ background: "#141414", minHeight: "720px" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-18">
              {/* Left */}
              <div>
                <h1 className="text-white text-[50px] leading-tight font-semibold tracking-tight">
                  Welcome to Outlier
                </h1>

                <ul className="mt-20 space-y-9">
                  <li className="flex items-center gap-5">
                    <WalletIcon />
                    <span className="text-white text-[18px]">Competitive pay, delivered weekly</span>
                  </li>
                  <li className="flex items-center gap-5">
                    <ClockIcon />
                    <span className="text-white text-[18px]">Set your own schedule</span>
                  </li>
                  <li className="flex items-start gap-5">
                    <div className="mt-0.5"><AiIcon /></div>
                    <span className="text-white text-[18px] leading-snug">
                      Improve pre-release AI models using your<br />existing knowledge and expertise
                    </span>
                  </li>
                </ul>
              </div>

              {/* Right */}
              <div className="flex flex-col pt-25">
              <button
                type="button"
                className="relative w-full flex items-center justify-center rounded-full border border-white/20 bg-transparent px-4 py-[11px] text-white text-[15px] font-medium hover:bg-white/5 transition-colors"
              >
                <div className="absolute left-5 flex items-center justify-center">
                  <GoogleIcon />
                </div>
                Continue with Google
              </button>

                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/20" />
                  <span className="text-white/70 text-[11px] tracking-[0.2em]">OR</span>
                  <div className="h-px flex-1 bg-white/20" />
                </div>

                <form onSubmit={handleContinue} className="flex flex-col w-full max-w-[400px]">
                  {/* Campo Email */}
                  <div className="flex flex-col mb-4">
                    <label className="text-[#a3a3a3] text-[14px] font-medium mb-1.5 self-start">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg px-3 py-2 text-white text-[14px] font-light outline-none transition-all
                        bg-[#1f1511] 
                        border border-[#4e2d24] 
                        focus:border-[#f76b15] 
                        focus:ring-1 focus:ring-[#f76b15]
                        [&-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s] 
                        [&-webkit-autofill]:[-webkit-text-fill-color:white]"
                    />
                  </div>

                  {showPassword && (
                      <div className="flex flex-col mb-2">
                        <label className="text-[#a3a3a3] text-[14px] font-medium mb-1.5 self-start">
                          Password
                        </label>
                        <input
                          type="password"
                          required
                          autoFocus
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full rounded-lg px-3 py-2 text-white text-[14px] font-light outline-none transition-all
                            bg-[#1f1511] 
                            border border-[#4e2d24] 
                            focus:border-[#f76b15] 
                            focus:ring-1 focus:ring-[#f76b15]
                            [&-webkit-autofill]:[transition:background-color_9999s_ease-in-out_0s] 
                            [&-webkit-autofill]:[-webkit-text-fill-color:white]"
                        />
                      </div>
                    )}

                  <button
                    type="submit"
                    className="mt-3 w-full rounded-full px-4 py-[11px] text-[15px] font-semibold text-black transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#f27226" }}
                  >
                    Continue
                  </button>

                  {showPassword && (
                    <a
                      href="#"
                      className="mt-3 text-center text-[14px] hover:underline"
                      style={{ color: "#f27226" }}
                    >
                      Forgot Password
                    </a>
                  )}
                </form>

                <p className="mt-6 text-white/80 text-[13px] leading-relaxed">
                  By signing up, I agree to the{" "}
                  <a href="#" style={{ color: "#f27226" }} className="hover:underline">Terms of Use</a>
                  , including the{" "}
                  <a href="#" style={{ color: "#f27226" }} className="hover:underline">Independent Contractor</a>{" "}
                  and{" "}
                  <a href="#" style={{ color: "#f27226" }} className="hover:underline">Arbitration Agreements</a>
                  , and acknowledge the{" "}
                  <a href="#" style={{ color: "#f27226" }} className="hover:underline">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WalletIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path opacity="0.35" d="M27.11 18.22h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78z" fill="#fff"/>
      <path opacity="0.35" d="M28.89 12.89h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78z" fill="#fff"/>
      <path opacity="0.35" d="M28.89 23.55h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78z" fill="#fff"/>
      <path d="M7.56 13.78a1.33 1.33 0 100-2.67 1.33 1.33 0 000 2.67z" fill="#fff"/>
      <path d="M13.68 15.46A4.44 4.44 0 0115.56 8.89c.35 0 .68.05 1 .14" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 21.78H6.67a3.56 3.56 0 01-3.56-3.56V6.67a3.56 3.56 0 013.56-3.56h18.67a3.56 3.56 0 013.55 3.56v.89" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M27.11 18.22h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78zM28.89 12.89h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78zM28.89 23.55h-8c-.98 0-1.78.8-1.78 1.78v1.78c0 .98.8 1.78 1.78 1.78h8c.98 0 1.78-.8 1.78-1.78v-1.78c0-.98-.8-1.78-1.78-1.78z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 28.89A12.89 12.89 0 1016 3.11a12.89 12.89 0 000 25.78z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path opacity="0.35" d="M16.44 8.49v7.96l-5.29 5.29a7.53 7.53 0 004.85 1.82 7.56 7.56 0 007.55-7.55c0-4.02-3.16-7.28-7.11-7.52z" fill="#fff"/>
      <path d="M16.44 8.49v7.96l-5.29 5.29a7.53 7.53 0 004.85 1.82 7.56 7.56 0 007.55-7.55c0-4.02-3.16-7.28-7.11-7.52z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function AiIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.56 22.67L10.22 7.55h-.32L3.55 22.67" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5.05 19.11h10.02" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20.89 22.67h7.55" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20.89 12.89h3.55v9.78" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M27.92 4.06l-2.03-.68-.68-2.03a.83.83 0 00-1.53 0l-.68 2.03-2.04.68a.83.83 0 000 1.53l2.04.68.68 2.03a.83.83 0 001.53 0l.68-2.03 2.03-.68a.83.83 0 000-1.53z" fill="#fff"/>
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 18 18"
      width="18"
      height="18"
    >
      <g fill="none" fillRule="evenodd">
        <path 
          fill="#4285F4" 
          fillRule="nonzero" 
          d="M17.64 9.2c0-.63-.06-1.25-.16-1.84H9v3.49h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.92a8.78 8.78 0 0 0 2.68-6.62z" 
        />
        <path 
          fill="#34A853" 
          fillRule="nonzero" 
          d="M9 18a8.6 8.6 0 0 0 5.96-2.18l-2.91-2.26a5.4 5.4 0 0 1-8.09-2.85h-3v2.33A9 9 0 0 0 9 18z" 
        />
        <path 
          fill="#FBBC05" 
          fillRule="nonzero" 
          d="M3.96 10.71a5.41 5.41 0 0 1 0-3.42V4.96h-3a9 9 0 0 0 0 8.08l3-2.33z" 
        />
        <path 
          fill="#EA4335" 
          fillRule="nonzero" 
          d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59A9 9 0 0 0 .96 4.95l3 2.34A5.36 5.36 0 0 1 9 3.58z" 
        />
      </g>
    </svg>
  );
}
