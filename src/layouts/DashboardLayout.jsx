import React, { useState } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Menu, Bell } from 'lucide-react';
import { useUser } from '../context/UserContext';

const DashboardLayout = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { profileData } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  // Check if we are in an Operations page
  const isOperationsPage = location.pathname.startsWith('/dashboard/admin');

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden">
      
      {/* Sidebar Component with Hover and Toggle Support */}
      <Sidebar 
        isManualExpanded={isSidebarExpanded} 
        setIsManualExpanded={setIsSidebarExpanded}
      />

      {/* Main Content wrapper */}
      <div className="flex-1 flex flex-col w-full h-full">
        
        {/* Header - Balanced Height */}
        <header className="flex items-center justify-between px-8 py-2 bg-white border-b border-slate-100 min-h-[64px]">
          
          {/* Left side: Menu button + Title */}
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
              className={`p-2.5 rounded-[12px] transition-all duration-300 group mr-6 shrink-0 ${
                isSidebarExpanded ? 'bg-[#5046e5] text-white shadow-lg shadow-indigo-500/20' : 'bg-[#f5f7ff] text-[#5046e5] hover:bg-[#ebf0ff]'
              }`}
              aria-label="Toggle Sidebar"
            >
              <Menu className="w-5 h-5 stroke-[2]" />
            </button>
            
            <div className="flex flex-col">
              <h1 className="text-[18px] font-bold text-[#0f172a] leading-none tracking-tight">
                {isOperationsPage ? 'Operations' : location.pathname.includes('/profile') ? 'Profile' : 'Overview'}
              </h1>
              <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-[0.2em] mt-1.5">
                {isOperationsPage ? 'Admin Point' : location.pathname.includes('/profile') ? 'User Settings' : 'CONTROL CENTER'}
              </span>
            </div>
          </div>

          {/* Right side: Status + Notifications + Profile */}
          <div className="flex items-center space-x-6">
            
            {/* System Online Badge (Moved to Right as per image) */}
            <div className="hidden md:flex items-center bg-[#f0fdf4] px-4 py-2 rounded-full border border-emerald-50 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest whitespace-nowrap">System Online</span>
            </div>

            {/* Notification Bell Icon */}
            <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-[#5046e5] hover:border-[#ebf0ff] hover:bg-[#f5f7ff] transition-all">
              <Bell className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Divider */}
            <div className="h-8 w-[1px] bg-slate-100"></div>

            {/* Profile Section */}
            <button 
              onClick={() => navigate('/dashboard/profile')}
              className="flex items-center space-x-4 p-1.5 rounded-2xl hover:bg-slate-50 transition-all"
            >
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-slate-900 leading-none">{profileData.name}</span>
                <span className="text-[10px] font-bold text-[#5046e5] uppercase mt-1.5">{profileData.role}</span>
              </div>
              <div className="w-10 h-10 rounded-[12px] bg-[#f5f7ff] flex items-center justify-center border border-[#ebf0ff] text-[#5046e5] font-bold text-sm overflow-hidden">
                {profileData.photo ? (
                  <img src={profileData.photo} alt="User" className="w-full h-full object-cover" />
                ) : (
                  profileData.name.split(' ').map(n => n[0]).join('')
                )}
              </div>
            </button>
          </div>
        </header>

        {/* Main Dashboard Area */}
        <main className="flex-1 overflow-y-auto p-10 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
