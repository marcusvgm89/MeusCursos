import { Search, Flag, Moon, Bell, MessageSquare, ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function TopBar() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-[#1a1f2e] border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <button className="text-gray-400 hover:text-white">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search here..."
            className="w-full bg-[#0f1419] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Flag className="w-5 h-5" />
        </button>

        <button className="text-gray-400 hover:text-white transition-colors">
          <Moon className="w-5 h-5" />
        </button>

        <button className="text-gray-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <button className="text-gray-400 hover:text-white transition-colors relative">
          <MessageSquare className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-gray-700"></div>

        <div className="flex items-center gap-3 group relative">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
            alt={user?.name}
            className="w-9 h-9 rounded-full object-cover border-2 border-gray-700"
          />
          <div className="hidden lg:block">
            <div className="text-sm font-medium text-white">{user?.name || 'Admin'}</div>
            <div className="text-xs text-gray-400 capitalize">{user?.role || 'Admin'}</div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />

          <div className="absolute top-full right-0 mt-2 w-48 bg-[#252d3f] border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
            <div className="p-2">
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#1a1f2e] rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
