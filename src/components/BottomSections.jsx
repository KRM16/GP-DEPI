import React from "react";
import { Link } from "react-router-dom";
import sarahPhoto from "../assets/sarah.jpg";
import { useAuth } from "../AuthContext";

function BottomSections() {
  const { currentUser } = useAuth();

  return (
    <>
      <section className="bg-[#F9F9FF] px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-[1140px] rounded-xl bg-[#E7EEFF] px-6 py-7 sm:flex sm:items-center sm:gap-12 sm:px-10">
          <div className="mb-6 shrink-0 sm:mb-0 sm:w-[230px]">
            <img
              src={sarahPhoto}
              alt="Sarah Jenkins"
              className="h-14 w-14 rounded-full object-cover object-center"
            />

            <h3 className="mt-2 text-[14px] font-semibold text-[#131D45]">
              Sarah Jenkins
            </h3>

            <p className="text-[10px] text-[#45464E]">
              Director of Engineering @ Vercel ecosystem startup
            </p>

            <div
              className="mt-2 flex gap-1 text-[15px] text-[#815600]"
              aria-label="5 out of 5 stars"
            >
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
          </div>

          <div>
            <blockquote className="text-[14px] italic leading-[1.6] text-[#131D45]">
              "When junior engineers send me a GitHub link with zero context, it
              is hard to gauge their value. When they send a PortfolioGenie
              site, I see their architecture decisions, pull requests, and
              problem-solving framework in seconds. It instantly moves them to
              the interview round."
            </blockquote>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] text-[#45464E]">
              <span>Reviewed 400+ Junior Portfolios</span>
              <span className="hidden sm:inline">•</span>
              <span className="font-semibold text-[#131D45]">
                Average review time cut from 12 mins to 2 mins
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F9FF] px-5 py-8 sm:px-8 sm:py-10">
        <div className="relative mx-auto flex min-h-[500px] max-w-[1216px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[#131D45] px-6 py-12 text-center shadow-[0_18px_35px_rgba(19,29,69,0.18)] sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(129,86,0,0.34),transparent_34%),radial-gradient(ellipse_at_20%_70%,rgba(107,126,190,0.27),transparent_42%)]" />

          <div className="relative z-10">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-[#394568] px-3 py-1 text-[9px] font-medium tracking-wide text-white">
              <svg
                viewBox="0 0 24 24"
                className="h-3 w-3 text-[#FCAF1E]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              TAKES UNDER 60 SECONDS
            </div>

            <h2 className="mx-auto mt-4 max-w-[560px] text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-[36px]">
              Stop Procrastinating Your
              <br />
              Portfolio.
              <br />
              Start Booking Engineering
              <br />
              Interviews.
            </h2>

            <p className="mx-auto mt-3 max-w-[480px] text-[12px] leading-[1.6] text-[#D6D9E7]">
              Connect your GitHub account today and launch your high-impact case
              studies before
              <br className="hidden sm:block" />
              your next job application.
            </p>

            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to={currentUser ? "/profile" : "/signup"}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#FCAF1E] px-6 text-[13px] font-semibold text-[#131D45] shadow-[0_5px_12px_rgba(252,175,30,0.24)] transition hover:bg-[#f5a70c] cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.3 3.33 1.64.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3.01-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.01 0 4.3-2.61 5.25-5.1 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                Connect GitHub Free
              </Link>

              <Link
                to="/templates"
                className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg bg-[#394568] px-5 text-[13px] font-medium text-white transition hover:bg-[#465477] cursor-pointer"
              >
                Browse Sample Portfolios
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="mt-4 font-mono text-[8px] leading-4 text-[#D6D9E7]">
              Free tier includes 3 active showcase projects, custom
              portfoliogenie.dev subdomain, &amp; automated GitHub sync.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#F0F3FF] px-5 py-6 sm:px-8 border-t border-slate-200/60">
        <div className="mx-auto flex max-w-[1216px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[14px] text-[#815600] shadow-xs">
              ✦
            </span>
            <span className="text-[13px] font-semibold text-[#131D45]">
              PortfolioGenie
            </span>
            <span className="text-[10px] text-[#45464E]">
              © 2025 PortfolioGenie Inc. For engineers building their legacy.
            </span>
          </div>

          <nav className="flex gap-5 text-[10px] text-[#45464E]">
            <a href="/#features" className="hover:text-[#131D45]">
              Features
            </a>
            <a href="/#how-it-works" className="hover:text-[#131D45]">
              How It Works
            </a>
            <Link to="/templates" className="hover:text-[#131D45]">
              Templates
            </Link>
            <Link to="/pricing" className="hover:text-[#131D45]">
              Pricing
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default BottomSections;
