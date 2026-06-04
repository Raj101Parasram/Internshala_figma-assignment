import React from "react";
import Ellipse1 from "../assets/images/Ellipse 256.png";
import Ellipse2 from "../assets/images/Ellipse 257.png";
import Ellipse3 from "../assets/images/Ellipse 258.png";
import Ellipse4 from "../assets/images/Ellipse 259.png";
import Ellipse5 from "../assets/images/Ellipse 260.png";
import Ellipse6 from "../assets/images/Ellipse 261.png";


function Hero() {
  return (
    <section className="hero" id="home">
        <h1>
          The <span className="highlight-yellow">thinkers</span>
          and doers were
          ch<span className="highlight-pink">anging</span>
          the
          <span className="highlight-green">status</span>
          Quo with
        </h1>

      <p>
        We are a team of strategists, designers communicators, researchers. Togeather,
        we belive that progress only hghappens when you refuse to play things safe.
      </p>

      <div className="hero-images">
        <img src={Ellipse1} alt="Hero Image 1" />
        <img src={Ellipse2} alt="Hero Image 2" />
        <img src={Ellipse3} alt="Hero Image 3" />
        <img src={Ellipse4} alt="Hero Image 4" />
        <img src={Ellipse5} alt="Hero Image 5" />
        <img src={Ellipse6} alt="Hero Image 6" />
      </div>
    </section>
  );
}

export default Hero;