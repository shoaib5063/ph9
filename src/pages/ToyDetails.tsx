import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toysData from '../data/toys.json';
import toast from 'react-hot-toast';

interface Toy {
  toyId: number;
  toyName: string;
  sellerName: string;
  sellerEmail: string;
  price: number;
  rating: number;
  availableQuantity: number;
  description: string;
  pictureURL: string;
  subCategory: string;
  thumbnail: string;
}

const ToyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [toy, setToy] = useState<Toy | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const toyId = parseInt(id || '0');
    const foundToy = toysData.find(t => t.toyId === toyId);
    
    if (foundToy) {
      setToy(foundToy);
      document.title = `ToyTopia - ${foundToy.toyName}`;
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTryNow = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success('Thank you for your interest! We will contact you soon about trying this toy.');
      setFormData({ name: '', email: '' });
      setLoading(false);
    }, 1000);
  };

  if (!toy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg text-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="breadcrumbs text-sm mb-6">
          <ul>
            <li><button onClick={() => navigate('/')} className="text-primary hover:underline">Home</button></li>
            <li><span className="text-base-content/70">Toy Details</span></li>
            <li><span className="text-base-content/70">{toy.toyName}</span></li>
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Toy Image */}
          <div className="space-y-4">
            <div className="card bg-base-100 shadow-xl">
              <figure>
                <img 
                  src={toy.pictureURL} 
                  alt={toy.toyName}
                  className="w-full h-96 object-cover"
                />
              </figure>
            </div>
          </div>

          {/* Toy Information */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">{toy.toyName}</h1>
              <p className="text-lg text-base-content/70">by {toy.sellerName}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="rating rating-lg">
                {[...Array(5)].map((_, i) => (
                  <input
                    key={i}
                    type="radio"
                    name={`rating-${toy.toyId}`}
                    className="mask mask-star-2 bg-secondary"
                    checked={i < Math.floor(toy.rating)}
                    readOnly
                  />
                ))}
              </div>
              <span className="text-2xl font-semibold">{toy.rating}</span>
              <span className="text-base-content/70">({toy.availableQuantity} reviews)</span>
            </div>

            <div className="text-4xl font-bold text-primary">
              ${toy.price}
            </div>

            <div className="badge badge-secondary badge-lg">
              {toy.subCategory}
            </div>

            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h3 className="card-title text-primary">Description</h3>
                <p className="text-base-content/80 leading-relaxed">{toy.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="stat bg-base-100 shadow rounded-lg">
                <div className="stat-title">Available Quantity</div>
                <div className="stat-value text-primary">{toy.availableQuantity}</div>
              </div>
              <div className="stat bg-base-100 shadow rounded-lg">
                <div className="stat-title">Seller</div>
                <div className="stat-value text-sm text-primary">{toy.sellerName}</div>
              </div>
            </div>

            {/* Try Now Form */}
            <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-primary mb-4">Try This Toy Now!</h3>
                <p className="text-base-content/70 mb-6">
                  Fill out the form below and we'll contact you about trying this amazing toy!
                </p>
                
                <form onSubmit={handleTryNow} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-base-content mb-2">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="input input-bordered w-full"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-base-content mb-2">
                      Your Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="input input-bordered w-full"
                      placeholder="Enter your email"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full"
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Submitting...
                      </>
                    ) : (
                      'Try Now'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body text-center">
              <div className="text-4xl mb-2">🛡️</div>
              <h3 className="card-title justify-center text-primary">Safety First</h3>
              <p className="text-base-content/70">All toys are tested for safety and meet international standards</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg">
            <div className="card-body text-center">
              <div className="text-4xl mb-2">🚚</div>
              <h3 className="card-title justify-center text-primary">Fast Delivery</h3>
              <p className="text-base-content/70">Quick and reliable shipping to your doorstep</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg">
            <div className="card-body text-center">
              <div className="text-4xl mb-2">💝</div>
              <h3 className="card-title justify-center text-primary">Quality Guarantee</h3>
              <p className="text-base-content/70">100% satisfaction guarantee or your money back</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;
