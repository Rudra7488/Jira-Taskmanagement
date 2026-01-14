function SidebarItem({ active, label }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
      active 
        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" 
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`}>
      <span>{label}</span>
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col p-4 gap-6 h-full shadow-xl">
      <div className="flex items-center gap-3 px-2 py-1">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
          Jr
        </div>
        <div className="font-bold text-lg tracking-tight">Jira</div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
          Menu
        </div>
        <SidebarItem label="Board" active />
      
      </div>
    </aside>
  );
}

