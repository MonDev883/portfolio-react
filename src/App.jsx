import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import About   from "./panels/About";
import Work    from "./panels/Work";
import Skills  from "./panels/Skills";
import Resume  from "./panels/Resume";
import Contact from "./panels/Contact";

// One place defining the tabs. The order here is the order in the sidebar.
// Each tab carries its own icon. Keeping them here rather than inside NavTab
// means the tab list stays the single place that defines the navigation.
export const TABS = [
  {
    id: "about",
    label: "About",
    icon: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
  },
  {
    id: "work",
    label: "Work",
    icon: (
      <>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    icon: (
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
  },
  {
    id: "resume",
    label: "Resume",
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 5L2 7" />
      </>
    ),
  },
];

const PANELS = {
  about:   About,
  work:    Work,
  skills:  Skills,
  resume:  Resume,
  contact: Contact,
};

function App() {
  // Read the URL hash on first render, so /#work opens straight to the projects
  const [active, setActive] = useState(() => {
    const fromHash = window.location.hash.replace("#", "");
    return PANELS[fromHash] ? fromHash : "about";
  });

  // Keep the URL in step. replaceState rather than pushState, so the back
  // button doesn't have to walk through every tab the visitor clicked.
  useEffect(() => {
    window.history.replaceState(null, "", "#" + active);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  const ActivePanel = PANELS[active];
  const activeLabel = TABS.find(t => t.id === active)?.label ?? active;

  return (
    // UPGRADED: Replaced bg-paper and text-ink with modern slate colors
    <div className="bg-slate-50 text-slate-900 antialiased min-h-screen font-sans">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid lg:grid-cols-[320px_1fr] 2xl:grid-cols-[360px_1fr] gap-6 2xl:gap-8">

          <div className="lg:sticky lg:top-8 lg:self-start lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto">
            <Sidebar active={active} onSelect={setActive} />
          </div>

          {/* UPGRADED: Added shadow-sm and clean borders to the main content window */}
          <main className="bg-white border border-[#0038A8]/20 rounded-2xl overflow-hidden min-h-[640px] shadow-sm flex flex-col">
            <div className="border-b border-[#0038A8]/20 bg-slate-50/50">
              {/* UPGRADED: The active tab label now uses your #0B2C6B brand color */}
              <span className="inline-block bg-[#0038A8] text-white text-[11px] font-black tracking-[0.2em] uppercase px-8 py-4 shadow-sm">
                {activeLabel}
              </span>
            </div>

            {/* key={active} forces React to remount on every tab change,
                which is what re-triggers the entry animation */}
            <div key={active} className="p-6 sm:p-10 flex-1 animate-in fade-in duration-300">
              <ActivePanel />
            </div>
          </main>

        </div>

        {/* UPGRADED: Footer text is cleaner and bolder */}
        <footer className="mt-12 text-center text-xs font-bold tracking-wider text-slate-400">
          © 2026 Raymond C. Mancera · Built with React, Vite and Tailwind
        </footer>
      </div>
    </div>
  );
}

export default App;