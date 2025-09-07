import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import logo from "../assets/logo.png"
const Footer = () => {
  return (
    <footer
      style={{
        background: "#111",
        color: "#fff",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        padding: "30px 20px",
        marginTop: "auto",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left: Logo and Name */}
          <Col xs={12} md={4} className="mb-4 mb-md-0 d-flex align-items-center">
            <img
              src={logo}  // Replace with your logo path
              alt="Logo"
              style={{
                height: "70px",
                width: "80px",
                borderRadius: "8px",
                marginRight: "12px",
              }}
            />
            
          </Col>

          {/* Right: Links and Social */}
          <Col xs={12} md={8}>
            <Row>
              {/* Quick Links */}
              <Col xs={6} md={6} className="mb-3 mb-md-0">
                <h5
                  style={{
                    color: "#62d6ff",
                    fontWeight: "700",
                    marginBottom: "20px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontSize: "clamp(1.2rem, 2vw, 1.4rem)",
                  }}
                >
                  Quick Links
                </h5>
                <ul
                  style={{
                    listStyle: "none",
                    paddingLeft: 0,
                    fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
                    marginBottom: 0,
                  }}
                >
                  {["home", "about", "projects", "skills", "contact"].map(
                    (link) => (
                      <li key={link} style={{ marginBottom: "10px" }}>
                        <a
                          href={`#${link}`}
                          style={{
                            textDecoration: "none",
                            color: "#bdbdbd",
                            textTransform: "capitalize",
                            transition: "color 0.3s",
                          }}
                          onMouseEnter={(e) =>
                            (e.target.style.color = "#62d6ff")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.color = "#bdbdbd")
                          }
                        >
                          {link}
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </Col>

              {/* Social Links */}
              <Col xs={6} md={6}>
                <h5
                  style={{
                    color: "#62d6ff",
                    fontWeight: "700",
                    marginBottom: "20px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontSize: "clamp(1.2rem, 2vw, 1.4rem)",
                  }}
                >
                  Follow Me
                </h5>
                <div style={{ display: "flex", gap: 20, fontSize: "1.5rem" }}>
                  
                  
                  <a
                    href="https://instagram.com/imkunj17"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://linkedin.com/in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="https://github.com/KunjPatel1712"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#62d6ff", transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.target.style.color = "#9eeaff")}
                    onMouseLeave={(e) => (e.target.style.color = "#62d6ff")}
                  >
                    <FaGithub />
                  </a>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>

        <hr style={{ borderColor: "#222", margin: "30px 0" }} />

        <p
          style={{
            color: "#777",
            textAlign: "center",
            fontSize: "0.9rem",
            marginTop: 0,
          }}
        >
          © {new Date().getFullYear()} Kunjkumar Patel. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
