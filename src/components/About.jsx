import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

const AboutSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Triggers the fade-in effect when the component mounts
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Container
      fluid
       id="about"
      className="d-flex align-items-center"
      style={{
        width:"100%",
        height:"100%",
        background: "#111",
        color: "#fff",
        fontFamily: "'Space Grotesk', Poppins, sans-serif",
        padding: "3rem 1rem",
      }}
    >
      <Row className="justify-content-center w-100">
        <Col
          xs={12}
          md={8}
          className="text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          
          <h1
  style={{
    fontSize: "clamp(2rem, 5vw, 3.5rem)",
    fontWeight: 800,
    marginBottom: "15px",
  }}
>
  <i className="bi bi-person-fill" style={{ marginRight: '10px', color: "#e4e4e4" }}></i> 
  About <span style={{ color: "#62d6ff" }}>Me</span>
</h1>


          <p
            className="mx-auto"
            style={{
              maxWidth: "700px",
              margin: "1rem auto",
              fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
              lineHeight: 1.7,
              color: "#e0e0e0",
            }}
          >
            I am a dedicated **Full Stack Web Developer** with a passion for building robust and scalable web applications. My expertise spans the entire development lifecycle, from front-end design to back-end functionality. I am highly proficient in the **MERN stack** (**MongoDB**, **Express.js**, **React.js**, **Node.js**), and I utilize modern tools like **Redux**, **Next.js**, **Bootstrap 5**, **HTML5**, and **CSS3** to create dynamic, responsive, and user-friendly web solutions. I thrive on new challenges and am committed to writing clean, efficient, and well-documented code.
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutSection;