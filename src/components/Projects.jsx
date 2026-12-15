import React from "react";
// Replace with your actual SaaS screenshot in src/assets/
import SaasAppImage from "../assets/saas.jpg";
// import JobAppTrackImage from "../assets/jobAppTrack.jpg";
// import EcommerceSite from "../assets/ecommerce.jpg";
// import ExpenseTracker from "../assets/expensetracker.jpg";
import WeatherApp from "../assets/weather.jpg";

const Projects = () => {
  const projects = [
    {
      title: "CRM SaaS Web Application", // Replace with your SaaS product's name
      description:
        "Full-stack SaaS platform built with Next.js, PostgreSQL, and Prisma featuring authentication, relational data workflows, and a responsive dashboard.",
      link: "https://client-dashboard-tan.vercel.app",
      image: SaasAppImage,
    },
    {
      title: "Weather Report App", // Replace with your SaaS product's name
      description:
        "React application to get a glance about the weather from any city.",
      link: "https://github.com/MahbubulArefin/weather-app",
      image: WeatherApp,
    },
    // {
    //   title: "E-Commerce App",
    //   description:
    //     "React storefront with product browsing, cart state, and checkout flow.",
    //   link: "https://github.com/MahbubulArefin/ecommerce-site",
    //   image: EcommerceSite,
    // },
    // {
    //   title: "Job Application Tracker",
    //   description:
    //     "Application pipeline tracker to organize roles, statuses, and follow-ups.",
    //   link: "https://github.com/MahbubulArefin/job-application-tracker",
    //   image: JobAppTrackImage,
    // },
    // {
    //   title: "Expense Tracker",
    //   description:
    //     "Personal finance tracker for logging transactions and monitoring spending.",
    //   link: "https://github.com/MahbubulArefin/expense-tracker",
    //   image: ExpenseTracker,
    // },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2>Selected Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dot" />
                <span className="browser-dot" />
                <span className="browser-dot" />
              </div>

              <div className="project-image">
                <img src={project.image} alt={`${project.title} screenshot`} />
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  href={project.link}
                  className="view-project"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;