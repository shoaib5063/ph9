import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import toysData from '../data/toys.json';

const Home: React.FC = () => {
  const [toys, setToys] = useState(toysData);

  useEffect(() => {
    document.title = 'ToyTopia - Home';
  }, []);

  const sliderImages = [
    {
      id: 1,
      title: "Discover Amazing Toys",
      subtitle: "Find the perfect toys for your little ones",
      image: "https://i.ibb.co/8XQYvKx/lego-bricks.jpg",
      buttonText: "Shop Now"
    },
    {
      id: 2,
      title: "Local Toy Stores",
      subtitle: "Support your community toy sellers",
      image: "https://i.ibb.co/7QmN8Kx/barbie-dreamhouse.jpg",
      buttonText: "Explore"
    },
    {
      id: 3,
      title: "Quality & Safety",
      subtitle: "All toys are tested for safety and quality",
      image: "https://i.ibb.co/9H8QvKx/hot-wheels-track.jpg",
      buttonText: "Learn More"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          className="mySwiper h-96 md:h-[500px]"
        >
          {sliderImages.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div 
                className="relative h-full bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="relative z-10 text-center text-white px-4">
                  <h1 
                    className="text-4xl md:text-6xl font-bold mb-4"
                    data-aos="fade-up"
                  >
                    {slide.title}
                  </h1>
                  <p 
                    className="text-xl md:text-2xl mb-8"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    {slide.subtitle}
                  </p>
                  <button 
                    className="btn btn-secondary btn-lg"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Popular Toys Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold text-primary mb-4"
              data-aos="fade-up"
            >
              Popular Toys
            </h2>
            <p 
              className="text-lg text-base-content"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Discover the most loved toys by kids and parents
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {toys.slice(0, 6).map((toy, index) => (
              <div 
                key={toy.toyId}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <figure className="px-4 pt-4">
                  <img 
                    src={toy.thumbnail} 
                    alt={toy.toyName}
                    className="rounded-xl h-48 w-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title text-primary">{toy.toyName}</h2>
                  <p className="text-sm text-base-content/70">{toy.sellerName}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="rating rating-sm">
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
                    <span className="text-sm font-semibold">{toy.rating}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-primary">${toy.price}</span>
                    <span className="text-sm text-base-content/70">
                      {toy.availableQuantity} in stock
                    </span>
                  </div>
                  <div className="card-actions justify-end">
                    <Link 
                      to={`/toy/${toy.toyId}`}
                      className="btn btn-primary"
                    >
                      View More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 
              className="text-4xl font-bold text-primary mb-4"
              data-aos="fade-up"
            >
              Why Choose ToyTopia?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div 
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="text-6xl mb-4">🏪</div>
              <h3 className="text-xl font-semibold mb-2">Local Stores</h3>
              <p className="text-base-content/70">Support your community toy sellers</p>
            </div>
            <div 
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="text-6xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold mb-2">Safe & Tested</h3>
              <p className="text-base-content/70">All toys are safety tested and certified</p>
            </div>
            <div 
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="text-6xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-base-content/70">Quick and reliable shipping options</p>
            </div>
            <div 
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">Top Rated</h3>
              <p className="text-base-content/70">Highly rated by parents and kids</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-primary-content">
        <div className="container mx-auto px-4 text-center">
          <h2 
            className="text-4xl font-bold mb-4"
            data-aos="fade-up"
          >
            Stay Updated
          </h2>
          <p 
            className="text-xl mb-8"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Get the latest toy updates and special offers
          </p>
          <div 
            className="max-w-md mx-auto flex gap-2"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input input-bordered flex-1 text-primary"
            />
            <button className="btn btn-secondary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
