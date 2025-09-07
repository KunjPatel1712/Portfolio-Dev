import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import '../index.css'; // Make sure this file includes any global font imports (e.g. Space Grotesk)
import logo from "../assets/logo.png"
const NavbarComponent = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className="shadow-sm"
      style={{
        fontFamily: "'Space Grotesk', Poppins, sans-serif", // Same fonts as HeroSection
        backgroundColor: scrolled ? '#1a1a1a' : '#111',
        transition: 'background-color 0.3s ease-in-out',
      }}
    >
      <Container>
        <Navbar.Brand href="#home" style={{ color: '#62d6ff' }}>
          <img src={logo} alt=""  srcset="" style={{ height: "50px", width: "70px" }} />
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="navbar-nav" 
          style={{ backgroundColor: '#393b3bff' }} // Brand accent color for toggle button
        />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto" style={{ fontWeight: 500 }}>
            {['home', 'about', 'projects', 'skills', 'contact'].map(section => (
              <Nav.Link 
                key={section} 
                href={`#${section}`} 
                style={{ 
                  color: '#fff', 
                  padding: '10px 15px',
                  textTransform: 'capitalize',
                  transition: 'color 0.3s',
                  fontFamily: "'Space Grotesk', Poppins, sans-serif"
                }}
                onMouseEnter={e => e.target.style.color = '#62d6ff'}
                onMouseLeave={e => e.target.style.color = '#fff'}
              >
                {section}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
