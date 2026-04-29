import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  UserPlus, 
  Mail, 
  Lock, 
  User, 
  ShieldCheck, 
  Search, 
  Trash2, 
  Edit2, 
  ShieldAlert, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Power,
  X,
  CheckCircle2
} from 'lucide-react';
import WmsLogo from '../../components/WmsLogo';
import { useUser } from '../../context/UserContext';

const AdminPoint = () => {
  const { 
    employees, 
    registerEmployee, 
    updateEmployee, 
    deleteEmployee, 
    toggleEmployeeStatus,
    login
  } = useUser();

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [showCreatePassword, setShowCreatePassword] = useState(false);

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showEditPassword, setShowEditPassword] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  const handleAdminVerify = async (e) => {
    e.preventDefault();
    
    // Call the real backend login to verify credentials
    const result = await login(adminEmail, adminPassword);
    
    if (result.success && (result.user.role === 'System Admin' || result.user.role === 'Admin')) {
      setIsAdminAuthenticated(true);
      toast.success('Admin Authenticated');
    } else if (result.success) {
      setAdminPassword('');
      toast.error('Access Denied. You do not have Admin privileges.');
    } else {
      setAdminPassword('');
      toast.error(result.message || 'Invalid Credentials');
    }
  };

  const [newEmployeeData, setNewEmployeeData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Employee'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployeeData({ ...newEmployeeData, [name]: value });
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    if (newEmployeeData.name && newEmployeeData.email && newEmployeeData.password) {
      const result = await registerEmployee(newEmployeeData);
      if (result.success) {
        setNewEmployeeData({ name: '', email: '', password: '', role: 'Employee' });
        toast.success(`Account created for ${newEmployeeData.name}`);
      } else {
        toast.error(result.message || 'Failed to create account');
      }
    }
  };

  const openEditModal = (employee) => {
    setEditingEmployee({ ...employee });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const result = await updateEmployee(editingEmployee.id, editingEmployee);
    if (result && result.success) {
      setIsEditModalOpen(false);
      setEditingEmployee(null);
      toast.success('Employee data updated');
    } else {
      toast.error(result?.message || 'Failed to update employee data');
    }
  };

  const handleToggleStatus = (emp) => {
    toggleEmployeeStatus(emp.id);
    const newStatus = emp.status === 'Active' ? 'Deactivated' : 'Activated';
    if (newStatus === 'Activated') {
      toast.success(`Account ${emp.name} Activated`);
    } else {
      toast.error(`Account ${emp.name} Deactivated`);
    }
  };

  const handleDelete = (emp) => {
    if (window.confirm(`Delete ${emp.name}?`)) {
      deleteEmployee(emp.id);
      toast.success('Employee deleted');
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- RENDERING ---

  if (!isAdminAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] animate-in fade-in zoom-in duration-500 px-4">
        <div className="w-full max-w-[440px] bg-white rounded-[40px] p-10 border border-slate-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] text-center">
          <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-[#5046e5] mx-auto mb-8 shadow-inner">
            <ShieldAlert className="w-10 h-10" strokeWidth={1.5} />
          </div>

          <h2 className="text-[28px] font-black text-[#0f172a] tracking-tight mb-3">Admin Access</h2>
          <p className="text-[#64748b] font-medium text-[15px] mb-10 leading-relaxed">
            Please enter your admin credentials to manage the employee directory.
          </p>

          <form onSubmit={handleAdminVerify} className="space-y-6">
            <div className="text-left">
              <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Admin Email</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@wms.com"
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                  required
                />
              </div>
            </div>

            <div className="text-left">
              <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Admin Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                <input
                  type={showAdminPassword ? 'text' : 'password'}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowAdminPassword(!showAdminPassword)}
                  className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                >
                  {showAdminPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end px-1">
              <Link
                to="/dashboard/admin/forgot-password"
                className="text-[13px] font-bold text-[#5046e5] hover:text-[#4338ca] transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center py-4 bg-[#0f172a] text-white rounded-2xl font-bold text-[15px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
            >
              Authorize Access
              <ChevronRight className="w-4 h-4 ml-2 opacity-50" strokeWidth={3} />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-center">
            <WmsLogo size={24} className="opacity-40" />
            <span className="ml-2 text-[10px] font-bold text-slate-300 uppercase tracking-widest">WMS Security Protocol</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 relative">

      {/* Edit Employee Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[40px] w-full max-w-[500px] shadow-2xl animate-in zoom-in duration-300 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-[#f8fafc]">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5046e5] mr-4">
                  <Edit2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#0f172a]">Edit Employee</h3>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Modify credentials</p>
                </div>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="p-8 space-y-5">
              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-2 ml-1">Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type="text"
                    value={editingEmployee.name}
                    onChange={(e) => setEditingEmployee({...editingEmployee, name: e.target.value})}
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-2 ml-1">Email Address</label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type="email"
                    value={editingEmployee.email}
                    onChange={(e) => setEditingEmployee({...editingEmployee, email: e.target.value})}
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-2 ml-1">Access Role</label>
                <select
                  value={editingEmployee.role}
                  onChange={(e) => setEditingEmployee({...editingEmployee, role: e.target.value})}
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-3 px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all appearance-none cursor-pointer"
                >
                  <option value="Employee">Warehouse Employee</option>
                  <option value="Manager">Operations Manager</option>
                  <option value="Security">Security Personnel</option>
                  <option value="Admin">System Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-2 ml-1">Update Password</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type={showEditPassword ? 'text' : 'password'}
                    value={editingEmployee.password || ''}
                    onChange={(e) => setEditingEmployee({...editingEmployee, password: e.target.value})}
                    placeholder="Leave blank to keep current password"
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-3 pl-12 pr-12 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditPassword(!showEditPassword)}
                    className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                  >
                    {showEditPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-[15px] hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-[#5046e5] text-white rounded-2xl font-bold text-[15px] hover:bg-[#4338ca] transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center"
                >
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-[#5046e5] mb-2">
            <ShieldCheck className="w-5 h-5 mr-2" strokeWidth={2.5} />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Verified Admin Access</span>
          </div>
          <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight">Admin Point</h2>
          <p className="text-[#64748b] font-medium mt-1">Manage your employees and system access.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setIsAdminAuthenticated(false);
              setAdminEmail('');
              setAdminPassword('');
              toast.success('Admin Point Locked');
            }}
            className="px-5 py-3 bg-white border border-slate-200 rounded-2xl text-red-500 font-bold text-sm hover:bg-red-50 hover:border-red-100 transition-all shadow-sm"
          >
            Lock Admin Point
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

        {/* Left: Create Employee Form */}
        <div className="xl:col-span-1">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] sticky top-8">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-[#5046e5] mr-4">
                <UserPlus className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-black text-[#0f172a]">Create Employee</h3>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-6">
              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type="text"
                    name="name"
                    value={newEmployeeData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Email Address</label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type="email"
                    name="email"
                    value={newEmployeeData.email}
                    onChange={handleInputChange}
                    placeholder="employee@wms.com"
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Password</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 w-5 h-5 text-[#cbd5e1]" strokeWidth={1.5} />
                  <input
                    type={showCreatePassword ? 'text' : 'password'}
                    name="password"
                    value={newEmployeeData.password}
                    onChange={handleInputChange}
                    placeholder="Set temporary password"
                    className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowCreatePassword(!showCreatePassword)}
                    className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                  >
                    {showCreatePassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.15em] mb-3 ml-1">Access Role</label>
                <select
                  name="role"
                  value={newEmployeeData.role}
                  onChange={handleInputChange}
                  className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 px-4 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] transition-all appearance-none cursor-pointer"
                >
                  <option value="Employee">Warehouse Employee</option>
                  <option value="Manager">Operations Manager</option>
                  <option value="Security">Security Personnel</option>
                  <option value="Admin">System Admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#0f172a] text-white rounded-2xl font-bold text-[15px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 mt-4"
              >
                Register Employee
              </button>
            </form>
          </div>
        </div>

        {/* Right: Employee Directory */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-[#0f172a]">Employee Directory</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#f8fafc] border-none rounded-xl py-2 pl-10 pr-4 text-xs font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500/10 w-64"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#f8fafc]/50">
                    <th className="px-8 py-5 text-[11px] font-black text-[#94a3b8] uppercase tracking-[0.15em]">Employee</th>
                    <th className="px-8 py-5 text-[11px] font-black text-[#94a3b8] uppercase tracking-[0.15em]">Role</th>
                    <th className="px-8 py-5 text-[11px] font-black text-[#94a3b8] uppercase tracking-[0.15em]">Status</th>
                    <th className="px-8 py-5 text-[11px] font-black text-[#94a3b8] uppercase tracking-[0.15em] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs mr-4">
                            {emp.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{emp.name}</p>
                            <p className="text-xs font-medium text-slate-400">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                          emp.role === 'Admin' || emp.role === 'System Admin' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-600'
                        }`}>
                          <ShieldCheck className="w-3 h-3 mr-1.5" />
                          {emp.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className={`flex items-center text-[13px] font-bold ${
                          emp.status === 'Active' ? 'text-emerald-600' : 'text-rose-500'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full mr-2 ${
                            emp.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}></div>
                          {emp.status}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          {/* Don't show actions for the current logged in user (usually admin can't deactivate themselves) */}
                          {emp.email !== 'premsanjukumar01@gmail.com' && (
                            <>
                              <button 
                                onClick={() => handleToggleStatus(emp)}
                                title={emp.status === 'Active' ? 'Deactivate Account' : 'Activate Account'}
                                className={`p-2 rounded-lg transition-all ${
                                  emp.status === 'Active' 
                                    ? 'text-slate-400 hover:text-rose-500 hover:bg-rose-50' 
                                    : 'text-rose-500 hover:text-emerald-600 hover:bg-emerald-50'
                                }`}
                              >
                                <Power className="w-4 h-4" />
                              </button>

                              <button 
                                onClick={() => openEditModal(emp)}
                                title="Edit Employee"
                                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>

                              <button 
                                onClick={() => handleDelete(emp)}
                                title="Delete Employee"
                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-8 bg-[#f8fafc]/30 text-center">
              <button className="text-sm font-bold text-[#5046e5] hover:underline transition-all">
                View all {filteredEmployees.length} employees
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPoint;
