import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
      setShowDropdown(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="navbar bg-primary text-primary-content shadow-lg">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16"></path>
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-primary">
            <li><Link to="/">Home</Link></li>
            {user && <li><Link to="/profile">My Profile</Link></li>}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold">
          🧸 ToyTopia
        </Link>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/" className="btn btn-ghost">Home</Link></li>
          {user && <li><Link to="/profile" className="btn btn-ghost">My Profile</Link></li>}
        </ul>
      </div>
      
      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <div 
              tabIndex={0} 
              role="button" 
              className="btn btn-ghost btn-circle avatar"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div className="w-10 rounded-full">
                <img 
                  alt="User" 
                  src={user.photoURL || 'https://i.ibb.co/5K8QvKx/default-avatar.png'} 
                />
              </div>
            </div>
            {showDropdown && (
              <ul 
                tabIndex={0} 
                className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52 text-primary"
                onClick={() => setShowDropdown(false)}
              >
                <li className="px-4 py-2">
                  <span className="font-semibold">{user.displayName || 'User'}</span>
                </li>
                <li><Link to="/profile">My Profile</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            )}
          </div>
        ) : (
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
