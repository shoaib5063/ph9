import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    photoURL: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'ToyTopia - My Profile';
    if (user) {
      setFormData({
        name: user.displayName || '',
        photoURL: user.photoURL || ''
      });
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }

    setLoading(true);
    try {
      await updateUserProfile(formData.name, formData.photoURL);
    } catch (error) {
      console.error('Profile update error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg text-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">My Profile</h1>
          <p className="text-lg text-base-content/70">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body text-center">
                <div className="avatar mb-4">
                  <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img 
                      src={user.photoURL || 'https://i.ibb.co/5K8QvKx/default-avatar.png'} 
                      alt="Profile" 
                    />
                  </div>
                </div>
                <h2 className="card-title justify-center text-primary">
                  {user.displayName || 'User'}
                </h2>
                <p className="text-base-content/70">{user.email}</p>
                <div className="badge badge-secondary mt-2">
                  Member since {new Date(user.metadata.creationTime || '').toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card bg-base-100 shadow-xl mt-6">
              <div className="card-body">
                <h3 className="card-title text-primary mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Toys Viewed</span>
                    <span className="font-semibold text-primary">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Favorites</span>
                    <span className="font-semibold text-primary">5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-base-content/70">Reviews</span>
                    <span className="font-semibold text-primary">3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Profile Form */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-primary mb-6">Edit Profile</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-base-content mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="input input-bordered w-full"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-base-content mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={user.email || ''}
                      disabled
                      className="input input-bordered w-full bg-base-200"
                      placeholder="Email address"
                    />
                    <p className="text-sm text-base-content/70 mt-1">
                      Email cannot be changed. Contact support if needed.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="photoURL" className="block text-sm font-medium text-base-content mb-2">
                      Photo URL
                    </label>
                    <input
                      id="photoURL"
                      name="photoURL"
                      type="url"
                      value={formData.photoURL}
                      onChange={handleInputChange}
                      className="input input-bordered w-full"
                      placeholder="Enter your photo URL"
                    />
                    {formData.photoURL && (
                      <div className="mt-2">
                        <p className="text-sm text-base-content/70 mb-2">Preview:</p>
                        <img 
                          src={formData.photoURL} 
                          alt="Preview" 
                          className="w-16 h-16 rounded-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="card-actions justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary"
                    >
                      {loading ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Saving...
                        </>
                      ) : (
                        'Save Changes'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Account Information */}
            <div className="card bg-base-100 shadow-xl mt-6">
              <div className="card-body">
                <h3 className="card-title text-primary mb-4">Account Information</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Account Status</span>
                    <div className="badge badge-success">Active</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Email Verified</span>
                    <div className={`badge ${user.emailVerified ? 'badge-success' : 'badge-warning'}`}>
                      {user.emailVerified ? 'Verified' : 'Not Verified'}
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Last Sign In</span>
                    <span className="text-sm">
                      {user.metadata.lastSignInTime ? 
                        new Date(user.metadata.lastSignInTime).toLocaleDateString() : 
                        'Unknown'
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card bg-base-100 shadow-xl mt-6">
              <div className="card-body">
                <h3 className="card-title text-primary mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm text-base-content/70">Viewed Lego Classic Bricks</span>
                    <span className="text-xs text-base-content/50 ml-auto">2 hours ago</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm text-base-content/70">Added Barbie Dreamhouse to favorites</span>
                    <span className="text-xs text-base-content/50 ml-auto">1 day ago</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm text-base-content/70">Reviewed Hot Wheels Track Set</span>
                    <span className="text-xs text-base-content/50 ml-auto">3 days ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
