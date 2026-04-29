import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  ChevronRight,
  ChevronDown,
  X,
  LogOut,
  Settings,
  UserCircle
} from 'lucide-react';
import WmsLogo from './WmsLogo';
import { useUser } from '../context/UserContext';

const Sidebar = ({ isManualExpanded, setIsManualExpanded }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useUser();
  
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Sidebar is expanded if it's manually toggled OR if the mouse is hovering over it
  const isExpanded = isManualExpanded || isHovered;
  const widthClass = isExpanded ? "w-[280px]" : "w-[85px]";

  return (
    <>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`flex flex-col bg-white h-full border-r border-slate-100 font-sans transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] shrink-0 z-50 ${widthClass}`}
      >

        {/* Logo Area */}
        <Link
          to="/dashboard"
          className={`flex items-center pt-10 pb-8 transition-all duration-300 hover:opacity-80 active:scale-95 ${isExpanded ? 'px-8' : 'px-0 justify-center'}`}
        >
          <WmsLogo size={36} className="shrink-0" />
          {isExpanded && (
            <span className="ml-3 text-[20px] font-bold text-[#0f172a] tracking-tight leading-tight whitespace-nowrap overflow-hidden">
              Warehouse
            </span>
          )}
        </Link>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          {/* Dashboard Active Link */}
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `flex items-center rounded-[14px] mb-8 transition-all duration-300 ${isActive
                ? 'bg-[#5046e5] text-white shadow-[0_8px_20px_-4px_rgba(80,70,229,0.3)]'
                : 'text-[#64748b] hover:bg-slate-50 hover:text-slate-900'
              } ${isExpanded ? 'px-5 py-4 justify-between' : 'p-4 justify-center'}`
            }
          >
            <div className="flex items-center">
              <LayoutDashboard className="w-[20px] h-[20px]" strokeWidth={2} />
              {isExpanded && <span className="ml-4 font-bold text-[14px] whitespace-nowrap">Dashboard</span>}
            </div>
            {isExpanded && location.pathname === '/dashboard' && (
              <ChevronRight className="w-4 h-4 opacity-70" strokeWidth={2.5} />
            )}
          </NavLink>

          {/* Divider Line */}
          <div className={`border-b border-slate-100 mb-8 mx-4 transition-all ${isExpanded ? 'opacity-100' : 'opacity-0'}`}></div>

          {/* Operations Section */}
          <div className="px-2">
            {isExpanded && (
              <h3 className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-[0.2em] mb-6 px-4 whitespace-nowrap">
                Operations
              </h3>
            )}
            <nav className="space-y-2">
              <NavLink
                to="/dashboard/admin"
                className={({ isActive }) =>
                  `flex items-center rounded-xl transition-all duration-300 ${isActive
                    ? 'text-[#5046e5] font-bold bg-indigo-50/50'
                    : 'text-[#64748b] hover:text-slate-900 hover:bg-slate-50'
                  } ${isExpanded ? 'px-4 py-3 justify-between' : 'p-4 justify-center'}`
                }
              >
                <div className="flex items-center">
                  <Shield className={`w-[20px] h-[20px] ${isExpanded ? 'mr-5' : 'mr-0'} text-[#94a3b8]`} strokeWidth={1.5} />
                  {isExpanded && <span className="font-semibold text-[14px] whitespace-nowrap">Admin Point</span>}
                </div>
              </NavLink>

              {/* Settings Section with Profile */}
              <div className="pt-2">
                <button
                  onClick={() => isExpanded && setIsSettingsOpen(!isSettingsOpen)}
                  className={`w-full flex items-center transition-all duration-300 rounded-xl ${isExpanded ? 'px-4 py-3 justify-between' : 'p-4 justify-center'
                    } text-[#64748b] hover:text-slate-900 hover:bg-slate-50`}
                >
                  <div className="flex items-center">
                    <Settings className={`w-[20px] h-[20px] ${isExpanded ? 'mr-5' : 'mr-0'} text-[#94a3b8]`} strokeWidth={1.5} />
                    {isExpanded && <span className="font-semibold text-[14px] whitespace-nowrap">Settings</span>}
                  </div>
                  {isExpanded && (
                    isSettingsOpen ? <ChevronDown className="w-4 h-4 opacity-40" /> : <ChevronRight className="w-4 h-4 opacity-40" />
                  )}
                </button>

                {/* Profile Sub-item */}
                {isSettingsOpen && isExpanded && (
                  <div className="mt-2 ml-4 animate-in slide-in-from-top-2 duration-300">
                    <NavLink
                      to="/dashboard/profile"
                      className={({ isActive }) =>
                        `flex items-center px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                          ? 'text-[#5046e5] font-bold bg-[#f5f7ff]'
                          : 'text-[#64748b] hover:text-slate-900 hover:bg-slate-50'
                        }`
                      }
                    >
                      <span className="font-medium text-[14px]">Profile</span>
                    </NavLink>
                  </div>
                )}

                {/* Mini Mode Icon for Profile */}
                {!isExpanded && (
                  <NavLink
                    to="/dashboard/profile"
                    className={({ isActive }) =>
                      `flex items-center justify-center p-4 rounded-xl mt-2 transition-all duration-300 ${isActive ? 'text-[#5046e5] bg-[#f5f7ff]' : 'text-[#64748b] hover:bg-slate-50'
                      }`
                    }
                  >
                    <UserCircle className="w-5 h-5" strokeWidth={1.5} />
                  </NavLink>
                )}
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom Sign Out Area */}
        <div className={`p-8 transition-all duration-300 ${isExpanded ? 'px-8' : 'px-0 flex justify-center'}`}>
          <button
            onClick={() => setShowLogoutModal(true)}
            className={`flex items-center text-[14px] font-bold text-[#64748b] hover:text-red-500 transition-colors group ${isExpanded ? 'w-full' : 'w-auto justify-center'}`}
          >
            <X className={`w-5 h-5 text-[#94a3b8] group-hover:text-red-500 transition-colors ${isExpanded ? 'mr-5' : 'mr-0'}`} strokeWidth={2} />
            {isExpanded && <span className="whitespace-nowrap font-semibold">Sign Out</span>}
          </button>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setShowLogoutModal(false)}
          ></div>
          <div className="relative bg-white rounded-[32px] p-8 w-full max-w-[400px] shadow-2xl border border-slate-100 animate-in zoom-in duration-300">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-6">
              <LogOut className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-[#0f172a] text-center mb-2">Sign Out</h3>
            <p className="text-[#64748b] text-center font-medium mb-8">
              Are you sure you want to log out?
            </p>
            <div className="flex flex-col space-y-3">
              <button
                onClick={handleLogout}
                className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold text-[15px] hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
              >
                Yes, Sign Out
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-[15px] hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
