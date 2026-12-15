import { Bell, Activity } from "lucide-react";

function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6 md:px-8">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Crowd Analytics</h2>
        <p className="text-sm text-slate-500">Monitor your venue activity</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 sm:flex">
          <Activity size={16} className="text-green-600" />
          <span className="text-xs font-medium text-green-700">Monitoring</span>
        </div>

        <button
          aria-label="Notifications"
          className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell size={20} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          A
        </div>
      </div>
    </header>
  );
}

export default Header;
