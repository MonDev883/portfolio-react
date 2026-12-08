export default function NavTab({ tab, isActive, isLast, onSelect }) {
  return (
    <li>
      <button
        role="tab"
        aria-selected={isActive}
        onClick={() => onSelect(tab.id)}
        // Added 'group' here so the icon and text can react together on hover
        className={`w-full flex items-center gap-4 text-left transition-all duration-200 group ${
          isLast ? "" : "border-b border-[#0038A8]/20"
        } ${isActive ? "bg-white" : "bg-white hover:bg-slate-50"}`}
      >
        <span
          className={`w-12 h-12 grid place-items-center shrink-0 transition-colors duration-200 ${
            isActive
              ? "bg-[#0038A8] text-white"
              : "bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-[#0038A8]"
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {tab.icon}
          </svg>
        </span>

        <span
          className={`text-sm transition-colors duration-200 ${
            isActive
              ? "text-[#0038A8] font-black tracking-wide"
              : "text-slate-500 font-semibold group-hover:text-[#0038A8]"
          }`}
        >
          {tab.label}
        </span>
      </button>
    </li>
  );
}