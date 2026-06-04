import React from "react";
import img from "../assets/images/image 348.png";

function About() {
  return (
    <section className="aboutus-section" id="studio">
        <div className="about-section">
            <h1>
              <span className="highlight-yellow">Tomorrow</span> should be
              better than <span className="highlight-green">today</span>
            </h1>

            <p>
              We are a team of strategists, designers communicators, researchers
              municafors, researcher
              Togeather, we belive that progress only happens when you refuse
              to play things safe.
            </p>

            <button> Read More → </button>
        </div>
        <img src={img} alt="About Us Image" className="about-image" />
    </section>
  );
}

export default About;