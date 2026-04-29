import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

const getJoinedDate = () => {
  const date = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
};

export const UserProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);

  // Currently Logged In User - TEMPORARY (Cleared when browser closes)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = sessionStorage.getItem('wms_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Profiles for every user (keyed by email) - PERSISTENT
  const [userProfiles, setUserProfiles] = useState(() => {
    const saved = localStorage.getItem('wms_user_profiles');
    return saved ? JSON.parse(saved) : {};
  });

  // Fetch all employees from the PostgreSQL backend
  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employees`);
      if (response.ok) {
        const data = await response.json();
        setEmployees(data);
      }
    } catch (err) {
      console.error('Failed to fetch employees from backend:', err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    sessionStorage.setItem('wms_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('wms_user_profiles', JSON.stringify(userProfiles));
  }, [userProfiles]);

  // Auth Actions
  const login = async (email, password) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      
      if (data.success) {
        setCurrentUser(data.user);
        return { success: true, user: data.user };
      }
      return { success: false, message: data.message };
    } catch {
      return { success: false, message: 'Server connection error. Ensure backend is running.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('wms_current_user');
  };

  // Employee Management
  const registerEmployee = async (data) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      
      if (result.success) {
        const newEmp = {
          ...data,
          id: result.id,
          status: 'Active',
          joinedDate: getJoinedDate()
        };
        setEmployees(prev => [...prev, newEmp]);
        
        // Create an empty profile for them
        setUserProfiles(prev => ({
          ...prev,
          [newEmp.email]: {
            phone: '',
            location: '',
            age: '',
            photo: null,
            joinedDate: newEmp.joinedDate
          }
        }));
        return { success: true };
      }
      return { success: false, message: result.message || 'Failed to register.' };
    } catch (err) {
      console.error(err);
      return { success: false, message: 'Server connection error.' };
    }
  };

  const updateEmployee = async (id, updatedData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employees/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      
      const result = await response.json();
      if (result.success) {
        setEmployees(prev => prev.map(emp => emp.id === id ? { ...emp, ...updatedData } : emp));
        
        // If updating the current user's own data, update their session too
        if (currentUser && currentUser.id === id) {
          setCurrentUser(prev => ({ ...prev, ...updatedData }));
        }
        return { success: true };
      } else {
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error('Error updating employee:', err);
      return { success: false, message: 'Server connection error.' };
    }
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const toggleEmployeeStatus = async (id) => {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;
    
    const newStatus = employee.status === 'Active' ? 'Deactivated' : 'Active';

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/employees/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      
      const result = await response.json();
      if (result.success) {
        setEmployees(prev => prev.map(emp => {
          if (emp.id === id) {
            return { ...emp, status: newStatus };
          }
          return emp;
        }));
      } else {
        console.error('Failed to update status:', result.message);
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Profile Actions
  const updateProfile = (newData) => {
    if (!currentUser) return;
    setUserProfiles(prev => ({
      ...prev,
      [currentUser.email]: { ...prev[currentUser.email], ...newData }
    }));
  };

  // Get current user's profile data
  const profileData = currentUser ? {
    ...currentUser,
    ...(userProfiles[currentUser.email] || {})
  } : null;

  return (
    <UserContext.Provider value={{ 
      employees, 
      currentUser, 
      profileData,
      login, 
      logout, 
      registerEmployee,
      updateEmployee,
      deleteEmployee,
      toggleEmployeeStatus,
      updateProfile,
      refreshEmployees: fetchEmployees
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
