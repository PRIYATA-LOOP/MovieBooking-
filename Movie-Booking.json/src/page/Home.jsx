 import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../components/MovieCard';
import Footer from "../page/Footer";
import { Play, TrendingUp, ChevronLeft, ChevronRight, Loader } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const TMDB_API_KEY = '80d491707d8cf7b38aa19c7ccab0952f';

  useEffect(() => {
    fetchMovies(currentPage);
  }, [currentPage]);

  const fetchMovies = async (page = 1) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&include_adult=false&include_video=false&page=${page}&limit=10`
      );
      
      // Get only 10 movies
      const limitedMovies = response.data.results.slice(0, 10);
      setMovies(limitedMovies);
      setTotalPages(response.data.total_pages > 500 ? 500 : response.data.total_pages);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movies:', error);
      toast.error('Failed to load movies');
      setLoading(false);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const heroSlides = [
    {
      title: "Experience Cinema Like Never Before",
      subtitle: "Book premium seats, get exclusive offers, and enjoy blockbuster movies",
      image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80",
      cta: "Explore Movies"
    },
    {
      title: "Early Bird Special Offers",
      subtitle: "Get 30% off on weekday morning shows",
      image: "https://images.unsplash.com/photo-1489599809516-9827b6d1cf13?w=1920&q=80",
      cta: "View Offers"
    },
    {
      title: "Dolby Atmos Experience",
      subtitle: "Immersive sound technology in selected theaters",
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1920&q=80",
      cta: "Book Now"
    }
  ];

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', color: '#fff' }}>
      <Toaster position="top-right" />
      
      {/* Hero Slider Section */}
      <section style={{
        position: 'relative',
        height: '85vh',
        overflow: 'hidden',
        marginBottom: '60px'
      }}>
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: `${(index - currentSlide) * 100}%`,
              width: '100%',
              height: '100%',
              background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'left 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 80px'
            }}
          >
            <div style={{ maxWidth: '700px', opacity: index === currentSlide ? 1 : 0, transition: 'opacity 0.5s' }}>
              <h1 style={{
                fontSize: '56px',
                fontWeight: '800',
                marginBottom: '20px',
                lineHeight: '1.2',
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                {slide.title}
              </h1>
              <p style={{
                fontSize: '20px',
                color: '#ccc',
                marginBottom: '40px',
                lineHeight: '1.6'
              }}>
                {slide.subtitle}
              </p>
              <button style={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                color: 'white',
                border: 'none',
                padding: '18px 50px',
                borderRadius: '30px',
                fontSize: '18px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'all 0.3s',
                boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)',
                ':hover': {
                  transform: 'scale(1.05)',
                  boxShadow: '0 15px 40px rgba(255, 107, 107, 0.6)'
                }
              }}>
                <Play size={22} />
                {slide.cta}
              </button>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          style={{
            position: 'absolute',
            left: '30px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            transition: 'all 0.3s',
            ':hover': {
              background: 'rgba(255, 107, 107, 0.8)'
            }
          }}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={nextSlide}
          style={{
            position: 'absolute',
            right: '30px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.5)',
            border: 'none',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
            transition: 'all 0.3s',
            ':hover': {
              background: 'rgba(255, 107, 107, 0.8)'
            }
          }}
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px'
        }}>
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                background: index === currentSlide ? '#FF6B6B' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                ':hover': {
                  background: index === currentSlide ? '#FF6B6B' : 'rgba(255,255,255,0.5)'
                }
              }}
            />
          ))}
        </div>
      </section>

      {/* Popular Movies Section */}
      <section style={{ padding: '0 40px 80px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <h2 style={{
            fontSize: '42px',
            fontWeight: '800',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <TrendingUp size={36} color="#FF6B6B" />
            Popular Movies
            <span style={{
              fontSize: '14px',
              background: '#333',
              color: '#FF6B6B',
              padding: '4px 12px',
              borderRadius: '20px',
              marginLeft: '15px',
              fontWeight: '600'
            }}>
              Page {currentPage} of {totalPages}
            </span>
          </h2>
          
          {/* Pagination Controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            background: '#1a1a1a',
            padding: '10px 20px',
            borderRadius: '30px',
            border: '1px solid #333'
          }}>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={{
                background: currentPage === 1 ? '#333' : '#FF6B6B',
                color: 'white',
                border: 'none',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.5 : 1,
                transition: 'all 0.3s'
              }}
            >
              <ChevronLeft size={20} />
            </button>
            
            <div style={{
              display: 'flex',
              gap: '5px',
              alignItems: 'center'
            }}>
              <span style={{ color: '#aaa', fontSize: '14px' }}>Page</span>
              <input
                type="number"
                min="1"
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (value >= 1 && value <= totalPages) {
                    handlePageChange(value);
                  }
                }}
                style={{
                  width: '60px',
                  background: '#333',
                  border: '1px solid #444',
                  borderRadius: '8px',
                  color: '#fff',
                  padding: '8px',
                  textAlign: 'center',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <span style={{ color: '#aaa', fontSize: '14px' }}>of {totalPages}</span>
            </div>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={{
                background: currentPage === totalPages ? '#333' : '#FF6B6B',
                color: 'white',
                border: 'none',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                opacity: currentPage === totalPages ? 0.5 : 1,
                transition: 'all 0.3s'
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '500px',
            gap: '20px'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              border: '5px solid #333',
              borderTopColor: '#FF6B6B',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ color: '#aaa', fontSize: '16px' }}>Loading movies...</p>
          </div>
        ) : movies.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            height: '400px',
            textAlign: 'center',
            gap: '20px'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: '#333',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Loader size={40} color="#FF6B6B" />
            </div>
            <p style={{ color: '#aaa', fontSize: '18px' }}>No movies found</p>
            <button
              onClick={() => fetchMovies(1)}
              style={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '25px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s',
                ':hover': {
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '40px',
              justifyContent: 'center',
              marginBottom: '60px'
            }}>
              {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Bottom Pagination */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px',
              marginTop: '40px',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                style={{
                  background: currentPage === 1 ? '#333' : 'transparent',
                  color: currentPage === 1 ? '#666' : '#FF6B6B',
                  border: `2px solid ${currentPage === 1 ? '#333' : '#FF6B6B'}`,
                  padding: '10px 20px',
                  borderRadius: '25px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  opacity: currentPage === 1 ? 0.5 : 1
                }}
              >
                First
              </button>
              
              <div style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center'
              }}>
                {[...Array(5)].map((_, index) => {
                  const pageNum = currentPage - 2 + index;
                  if (pageNum >= 1 && pageNum <= totalPages) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        style={{
                          background: currentPage === pageNum ? '#FF6B6B' : 'transparent',
                          color: currentPage === pageNum ? 'white' : '#aaa',
                          border: `2px solid ${currentPage === pageNum ? '#FF6B6B' : '#333'}`,
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontWeight: '600',
                          transition: 'all 0.3s',
                          ':hover': {
                            background: currentPage === pageNum ? '#FF6B6B' : '#333',
                            transform: 'translateY(-2px)'
                          }
                        }}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                  return null;
                })}
              </div>
              
              <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                style={{
                  background: currentPage === totalPages ? '#333' : 'transparent',
                  color: currentPage === totalPages ? '#666' : '#FF6B6B',
                  border: `2px solid ${currentPage === totalPages ? '#333' : '#FF6B6B'}`,
                  padding: '10px 20px',
                  borderRadius: '25px',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'all 0.3s',
                  opacity: currentPage === totalPages ? 0.5 : 1
                }}
              >
                Last
              </button>
            </div>
          </>
        )}

        {/* Stats Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '30px',
          marginTop: '80px',
          padding: '40px',
          background: 'linear-gradient(135deg, #1a1a1a, #222)',
          borderRadius: '25px',
          border: '1px solid #333'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px'
            }}>
              {movies.length}
            </div>
            <div style={{ color: '#aaa', fontSize: '16px' }}>Movies Loaded</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px'
            }}>
              {Math.max(...movies.map(m => m.vote_average || 0)).toFixed(1)}
            </div>
            <div style={{ color: '#aaa', fontSize: '16px' }}>Highest Rating</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px'
            }}>
              {new Date().getFullYear()}
            </div>
            <div style={{ color: '#aaa', fontSize: '16px' }}>Latest Releases</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontSize: '48px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '10px'
            }}>
              {currentPage}
            </div>
            <div style={{ color: '#aaa', fontSize: '16px' }}>Current Page</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;