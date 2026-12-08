import { TABS } from "../App";
import NavTab from "./NavTab";

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="lg:sticky lg:top-8 lg:self-start">
      <div className="bg-white border border-[#0038A8]/20 rounded-2xl overflow-hidden shadow-sm">

        {/* Identity */}
        <div className="p-8 pb-6 text-center">
          <div className="w-40 h-40 mx-auto rounded-full border-4 border-slate-100 bg-slate-50 grid place-items-center shadow-inner overflow-hidden">
            {/* 
              This looks for a file named 'profile.jpg' in your public folder. 
              If it can't find it yet, it generates a professional placeholder with your initials.
            */}
            <img
              src="/profile.jpg"
              alt="Raymond C. Mancera"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://ui-avatars.com/api/?name=Raymond+Mancera&background=0B2C6B&color=fff&size=200";
              }}
            />
          </div>

          <h1 className="text-xl font-black text-slate-900 mt-5 tracking-tight">
            Raymond C. Mancera
          </h1>
          
          {/* Upgraded Professional Title */}
          <p className="text-[11px] tracking-[0.15em] uppercase text-[#0038A8] font-bold mt-2">
            Full-Stack MERN Developer
          </p>
          
          <p className="text-[11px] text-slate-500 mt-1 font-medium tracking-wide">
            Navotas City, PH
          </p>
        </div>

        {/* Nav */}
        <nav className="border-t border-[#0038A8]/20" aria-label="Sections">
          <ul role="tablist">
            {TABS.map((tab, i) => (
              <NavTab
                key={tab.id}
                tab={tab}
                isActive={active === tab.id}
                isLast={i === TABS.length - 1}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </nav>
      </div>

      <a
        href="https://github.com/MonDev883"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 block text-center text-xs font-bold tracking-widest text-slate-400 hover:text-[#0038A8] transition-colors"
      >
        github.com/MonDev883 ↗
      </a>
    </aside>
  );
}