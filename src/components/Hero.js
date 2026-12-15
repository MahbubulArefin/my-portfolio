import React from "react";
import profilePic from "../assets/dp.jpg";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-eyebrow">Full-Stack &amp; SaaS Developer</span>
          <h1>Hi, I&apos;m Mahbubul Arefin.</h1>
          <p>
            I design and build full-stack web applications and SaaS products
            using React, Next.js, PostgreSQL, and Prisma—turning complex
            workflows into fast, reliable software.
          </p>
          <a href="#projects" className="hero-button">
            Explore Projects
          </a>
        </div>

        <div className="hero-image">
          <img src={profilePic} alt="Portrait of Mahbubul Arefin" />
        </div>
      </div>
    </section>
  );
};

export default Hero;