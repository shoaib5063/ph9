import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  useEffect(() => {
    document.title = 'ToyTopia - Page Not Found';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-4xl font-bold text-primary mb-4">Oops! Page Not Found</h2>
          <p className="text-lg text-base-content/70 mb-8 max-w-md mx-auto">
            The page you're looking for seems to have wandered off to the toy box. 
            Don't worry, let's get you back to the fun!
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/" className="btn btn-primary btn-lg">
            🏠 Go Home
          </Link>
          
          <div className="divider">OR</div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <Link to="/" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body text-center">
                <div className="text-4xl mb-2">🧸</div>
                <h3 className="card-title justify-center text-primary">Browse Toys</h3>
                <p className="text-sm text-base-content/70">Discover amazing toys</p>
              </div>
            </Link>

            <Link to="/login" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body text-center">
                <div className="text-4xl mb-2">🔐</div>
                <h3 className="card-title justify-center text-primary">Sign In</h3>
                <p className="text-sm text-base-content/70">Access your account</p>
              </div>
            </Link>

            <Link to="/register" className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="card-body text-center">
                <div className="text-4xl mb-2">✨</div>
                <h3 className="card-title justify-center text-primary">Join Us</h3>
                <p className="text-sm text-base-content/70">Create an account</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Fun Animation */}
        <div className="mt-12">
          <div className="text-6xl animate-bounce">🎈</div>
          <p className="text-sm text-base-content/50 mt-2">
            Even our balloons are looking for the missing page!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
