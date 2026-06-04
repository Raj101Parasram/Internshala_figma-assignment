import React from "react";
import img1 from "../assets/images/Ellipse 263.png";
import img2 from "../assets/images/Ellipse 264.png";
import img3 from "../assets/images/Ellipse 265.png";
import img4 from "../assets/images/Ellipse 266.png";
import img5 from "../assets/images/Ellipse 267.png";
import img6 from "../assets/images/Ellipse 268.png";
import img7 from "../assets/images/Ellipse 270.png";
import img8 from "../assets/images/Ellipse 259.png";


function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
    
      <div className="testimonial-img">
        <img src={img1} alt="Testimonial Image 1" />
        <img src={img2} alt="Testimonial Image 2" />
        <img src={img3} alt="Testimonial Image 3" />
        <img src={img4} alt="Testimonial Image 4" />
      </div>

      <div className="testimonials-content">
        <h2>
          <span className="highlight-green">What</span> our customer says
          <span className="highlight-yellow">About Us</span>
        </h2>

        <p>
          Elementum delivered the site with inthe timeline
          as they requested. Inthe end, the client found a 50%
          increase in traffic with in days since its launch. They
          also had an impressive ability to use technologies that
          the company hasnt used, which have also proved to
          be easy to use and reliable.
        </p>
      </div>
      <div className="testimonial-img">
        <img src={img5} alt="Testimonial Image 5" />
        <img src={img6} alt="Testimonial Image 6" />
        <img src={img7} alt="Testimonial Image 7" />
        <img src={img8} alt="Testimonial Image 8" />
      </div>
    </section>
  );
}

export default Testimonials;