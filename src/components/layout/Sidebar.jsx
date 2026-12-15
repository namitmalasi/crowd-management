
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  LogOut,
  Activity,
} from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-xl font-bold text-white">
          K
        </div>
        <div>
          <h1 className="font-bold text-slate-900">Kloudspot</h1>
          <p className="text-xs text-slate-500">Crowd Management</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          <NavLink to="/overview" className={linkClass}>
            <LayoutDashboard size={19} />
            Overview
          </NavLink>

          <NavLink to="/entries" className={linkClass}>
            <Users size={19} />
            Crowd Entries
          </NavLink>
        </nav>
      </div>

      <div className="mt-auto border-t border-slate-100 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
