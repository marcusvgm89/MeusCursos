import {
  LayoutDashboard,
  Home,
  ShoppingCart,
  Tag,
  Package,
  FileText,
  Users,
  UserCircle,
  Image,
  BarChart3,
  MapPin,
  Settings,
  FileStack,
  ChevronDown
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [dashboardOpen, setDashboardOpen] = useState(true);
  const [ecommerceOpen, setEcommerceOpen] = useState(false);

  return (
    <aside className="w-64 bg-[#1a1f2e] border-r border-gray-800 flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <span className="text-white font-semibold text-lg">Remos</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <div className="text-xs font-semibold text-gray-500 uppercase mb-3 px-3">
            Main Home
          </div>
          <div>
            <button
              onClick={() => setDashboardOpen(!dashboardOpen)}
              className="w-full flex items-center justify-between px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-5 h-5" />
                <span className="text-sm font-medium">Dashboard</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform ${dashboardOpen ? 'rotate-180' : ''}`} />
            </button>
            {dashboardOpen && (
              <div className="ml-8 mt-1 space-y-1">
                <button
                  onClick={() => onPageChange('home-01')}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                    currentPage === 'home-01'
                      ? 'text-blue-400 bg-blue-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-[#252d3f]'
                  }`}
                >
                  Home 01
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
                  Home 02
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
                  Home 03
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
                  Home 03 Dark
                </button>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-gray-500 uppercase mb-3 px-3">
            All Page
          </div>
          <div className="space-y-1">
            <button
              onClick={() => setEcommerceOpen(!ecommerceOpen)}
              className="w-full flex items-center justify-between px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5" />
                <span className="text-sm font-medium">Ecommerce</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform ${ecommerceOpen ? 'rotate-180' : ''}`} />
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <Tag className="w-5 h-5" />
              <span className="text-sm font-medium">Category</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <Package className="w-5 h-5" />
              <span className="text-sm font-medium">Attributes</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <FileText className="w-5 h-5" />
              <span className="text-sm font-medium">Order</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <Users className="w-5 h-5" />
              <span className="text-sm font-medium">User</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <UserCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Roles</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <Image className="w-5 h-5" />
              <span className="text-sm font-medium">Gallery</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <BarChart3 className="w-5 h-5" />
              <span className="text-sm font-medium">Report</span>
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-gray-500 uppercase mb-3 px-3">
            Setting
          </div>
          <div className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <MapPin className="w-5 h-5" />
              <span className="text-sm font-medium">Location</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
              <span className="text-sm font-medium">Setting</span>
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-[#252d3f] rounded-lg transition-colors">
              <FileStack className="w-5 h-5" />
              <span className="text-sm font-medium">Pages</span>
            </button>
          </div>
        </div>
      </nav>
    </aside>
  );
}
