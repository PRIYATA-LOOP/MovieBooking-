import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer style={{
      background: '#0a0a0a',
      borderTop: '1px solid #333',
      marginTop: '80px',
      padding: '60px 40px 30px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        marginBottom: '40px'
      }}>
        {/* Company Info */}
        <div>
          <h3 style={{
            fontSize: '24px',
            fontWeight: '700',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            CineBook
          </h3>
          <p style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '20px' }}>
            Your ultimate destination for movie bookings. Experience cinema like never before with premium seats, exclusive offers, and hassle-free booking.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
              <a key={index} href="#" style={{
                width: '40px',
                height: '40px',
                background: '#333',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s',
                ':hover': {
                  background: '#FF6B6B',
                  transform: 'translateY(-3px)'
                }
              }}>
                <Icon size={20} color="#fff" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '18px', marginBottom: '20px', fontWeight: '600' }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Home', 'Movies', 'My Bookings', 'Offers'].map((item) => (
              <li key={item} style={{ marginBottom: '12px' }}>
                <Link to={`/${item.toLowerCase().replace(' ', '-')}`} style={{
                  color: '#aaa',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  ':hover': { color: '#FF6B6B' }
                }}>
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '18px', marginBottom: '20px', fontWeight: '600' }}>
            Legal
          </h4>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              { name: 'Terms & Conditions', path: '/terms' },
              { name: 'Privacy Policy', path: '/privacy' },
              { name: 'Cookie Policy', path: '/cookies' },
              { name: 'FAQ', path: '/faq' }
            ].map((item) => (
              <li key={item.name} style={{ marginBottom: '12px' }}>
                <Link to={item.path} style={{
                  color: '#aaa',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  ':hover': { color: '#FF6B6B' }
                }}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '18px', marginBottom: '20px', fontWeight: '600' }}>
            Contact Us
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={18} color="#FF6B6B" />
              <span style={{ color: '#aaa' }}>+977 9800000000</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={18} color="#FF6B6B" />
              <span style={{ color: '#aaa' }}>support@cinebook.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MapPin size={18} color="#FF6B6B" />
              <span style={{ color: '#aaa' }}>Kathmandu, Nepal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div style={{
        borderTop: '1px solid #333',
        paddingTop: '30px',
        textAlign: 'center',
        color: '#666',
        fontSize: '14px'
      }}>
        <p>© {new Date().getFullYear()} CineBook. All rights reserved.</p>
        <p style={{ marginTop: '10px' }}>Made with ❤️ for movie lovers</p>
      </div>
    </footer>
  );
}

export default Footer;