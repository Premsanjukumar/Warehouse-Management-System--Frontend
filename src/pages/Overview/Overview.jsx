import React from 'react';

const Overview = () => {
  return (
    <div className="bg-white rounded-[40px] p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 min-h-[60vh] flex items-center justify-center animate-in fade-in zoom-in duration-700">
      <div className="text-center">
        <h1 className="text-[42px] font-black text-[#0f172a] tracking-tight mb-4">
          Warehouse Dashboard
        </h1>
        <p className="text-[#64748b] text-xl font-medium max-w-lg mx-auto leading-relaxed">
          Welcome to the control center. Select an option from the sidebar to manage employees or view warehouse operations.
        </p>
      </div>
    </div>
  );
};

export default Overview;
