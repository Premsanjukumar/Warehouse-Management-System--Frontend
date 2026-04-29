import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Mail, Phone, MapPin, Lock, ChevronRight, CheckCircle2, Edit3, Save, Calendar, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useUser } from '../../context/UserContext';

const Profile = () => {
  const navigate = useNavigate();
  const { profileData, updateProfile, logout } = useUser();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  
  // Local state for editing before saving
  const [localData, setLocalData] = useState({ ...profileData });

  // Sync local data if profileData changes (e.g. after login/logout)
  useEffect(() => {
    if (profileData) {
      setLocalData({ ...profileData });
    }
  }, [profileData]);

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocalData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateProfile(localData);
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      toast.error("New passwords do not match!");
      return;
    }
    
    if (passwords.new === '') {
      toast.error("New password cannot be empty!");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: profileData.email,
          currentPassword: passwords.current,
          newPassword: passwords.new
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setShowPasswordModal(true);
        setPasswords({ current: '', new: '', confirm: '' });
      } else {
        toast.error(data.message || 'Failed to change password');
      }
    } catch {
      toast.error('Server connection error. Please try again.');
    }
  };

  const handlePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const photoUrl = reader.result;
        setLocalData(prev => ({ ...prev, photo: photoUrl }));
        updateProfile({ photo: photoUrl }); // Update globally immediately for better UX
        toast.success('Profile photo updated');
      };
      reader.readAsDataURL(file);
    }
  };

  if (!profileData) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight">Account Profile</h2>
          <p className="text-[#64748b] font-medium mt-1">Manage your personal information and security settings.</p>
        </div>
        <button 
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className={`flex items-center px-6 py-3 rounded-2xl font-bold text-sm transition-all shadow-lg ${
            isEditing 
              ? 'bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-600' 
              : 'bg-[#5046e5] text-white shadow-indigo-500/20 hover:bg-indigo-600'
          }`}
        >
          {isEditing ? (
            <><Save className="w-4 h-4 mr-2" /> Save Changes</>
          ) : (
            <><Edit3 className="w-4 h-4 mr-2" /> Edit Profile</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Left: Avatar and Basic Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] text-center relative group">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*"
            />
            <div className="relative inline-block cursor-pointer" onClick={handlePhotoClick}>
              <div className="w-32 h-32 bg-indigo-50 rounded-[40px] flex items-center justify-center border-4 border-white shadow-xl overflow-hidden hover:opacity-90 transition-opacity">
                {profileData.photo ? (
                  <img src={profileData.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-[#5046e5]" strokeWidth={1.5} />
                )}
              </div>
              <div className="absolute bottom-1 right-1 p-2.5 bg-[#5046e5] text-white rounded-2xl shadow-lg border-4 border-white">
                <Camera className="w-4 h-4" />
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#0f172a]">{profileData.name}</h3>
              <p className="text-[#5046e5] text-[11px] font-black uppercase tracking-widest mt-1 bg-indigo-50 inline-block px-3 py-1 rounded-lg">
                {profileData.role}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <h4 className="text-[11px] font-black text-[#94a3b8] uppercase tracking-[0.2em] mb-4 ml-1">Account Stats</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Access level</span>
                <span className="text-sm font-black text-[#5046e5]">Global Admin</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-xl">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Joined</span>
                <span className="text-sm font-bold text-slate-700">{profileData.joinedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Detailed Form */}
        <div className="md:col-span-2 space-y-8">
          
          {/* General Information */}
          <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <h3 className="text-xl font-black text-[#0f172a] mb-8">General Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="name"
                    value={localData.name || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Age</label>
                <div className="relative flex items-center">
                  <Calendar className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="number" 
                    name="age"
                    value={localData.age || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="email" 
                    name="email"
                    value={localData.email || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Role</label>
                <div className="relative flex items-center">
                  <ShieldCheck className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="role"
                    value={localData.role || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Phone Number</label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="phone"
                    value={localData.phone || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Location</label>
                <div className="relative flex items-center">
                  <MapPin className="absolute left-4 w-5 h-5 text-slate-300" strokeWidth={1.5} />
                  <input 
                    type="text" 
                    name="location"
                    value={localData.location || ''} 
                    onChange={handleInputChange}
                    readOnly={!isEditing} 
                    className={`w-full border rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 transition-all ${
                      isEditing ? 'bg-white border-indigo-200 focus:ring-4 focus:ring-indigo-500/5' : 'bg-[#f8fafc] border-transparent'
                    }`} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Security / Password Change */}
          <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-[#5046e5] mr-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-black text-[#0f172a]">Security & Password</h3>
            </div>

            <form onSubmit={handlePasswordChange} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Current Password</label>
                  <div className="relative flex items-center">
                    <input 
                      type={showCurrentPassword ? 'text' : 'password'} 
                      value={passwords.current}
                      onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                      placeholder="Enter current password" 
                      className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-6 pr-12 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] outline-none transition-all" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                    >
                      {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">New Password</label>
                  <div className="relative flex items-center">
                    <input 
                      type={showNewPassword ? 'text' : 'password'} 
                      value={passwords.new}
                      onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                      placeholder="New password" 
                      className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-6 pr-12 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] outline-none transition-all" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#94a3b8] uppercase tracking-widest ml-1">Confirm New Password</label>
                  <div className="relative flex items-center">
                    <input 
                      type={showConfirmPassword ? 'text' : 'password'} 
                      value={passwords.confirm}
                      onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                      placeholder="Confirm new password" 
                      className="w-full bg-[#f8fafc] border border-slate-100 rounded-2xl py-4 pl-6 pr-12 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5046e5] outline-none transition-all" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 text-slate-300 hover:text-[#5046e5] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>
              <button 
                type="submit"
                className="px-8 py-4 bg-[#0f172a] text-white rounded-2xl font-bold text-[15px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
              >
                Update Security Settings
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Password Change Confirmation Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowPasswordModal(false)}></div>
          <div className="relative bg-white rounded-[40px] p-10 w-full max-w-[440px] shadow-2xl border border-slate-100 text-center animate-in zoom-in fade-in duration-300">
            <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-500 mx-auto mb-8 shadow-inner">
              <CheckCircle2 className="w-10 h-10" strokeWidth={2.5} />
            </div>
            <h3 className="text-[28px] font-black text-[#0f172a] tracking-tight mb-3">Password Updated</h3>
            <p className="text-[#64748b] font-medium text-[15px] mb-10 leading-relaxed">
              Your security settings have been updated successfully. Please use your new password for future logins.
            </p>
            <button 
              onClick={() => {
                setShowPasswordModal(false);
                logout();
                navigate('/login');
              }}
              className="w-full flex items-center justify-center py-4 bg-[#0f172a] text-white rounded-2xl font-bold text-[15px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
            >
              Log In Again
              <ChevronRight className="w-4 h-4 ml-2 opacity-50" strokeWidth={3} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;
