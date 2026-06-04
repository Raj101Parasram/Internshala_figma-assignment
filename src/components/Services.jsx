import React from "react";
import img from "../assets/images/image 318.png";

function Services() {
  return (
    <section className="services-section" id="services">
        <img src={img} alt="Services Image" className="services-image" />
        <div className="services-content">
            <h1>
              <span className="highlight-green">See</span> how we can
              help you <span className="highlight-yellow">progress</span>
            </h1>

            <p>
                We add a layer of fearless insights and action that allows change
                makers to accelerate their progress in areas such as brand, design
                digital, comms and social research.
            </p>

            <button>Read More</button>
        </div>
    </section>
  );
}

export default Services;