import { useState } from "react";

function Navbar() {

  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="navbar">
        <h2>Elementum</h2>

        <ul className="nav-links">

          <li onClick={() =>document.getElementById("home").scrollIntoView({behavior:"smooth"})}>
          Home
          </li>

          <li onClick={() =>document.getElementById("studio").scrollIntoView({behavior:"smooth"})}>
          Studio
          </li>

          <li onClick={() =>document.getElementById("services").scrollIntoView({behavior:"smooth"})}>
          Services
          </li>

          <li onClick={() =>document.getElementById("contact").scrollIntoView({behavior:"smooth"})}>
          Contact
          </li>

          <li onClick={() =>document.getElementById("faq").scrollIntoView({behavior:"smooth"})}>
          FAQ's
          </li>
        
        </ul>
        
        <button className="menuicon" onClick={() => setShowMenu(!showMenu)}>  ☰  </button>

        {showMenu && (
        <ul className="mobile-menu">

          <li onClick={() => {document.getElementById("home").scrollIntoView({behavior: "smooth"}); setShowMenu(false);}}>
            Home
          </li>

          <li onClick={() => {document.getElementById("studio").scrollIntoView({  behavior: "smooth"});setShowMenu(false); }}>
            Studio
          </li>

          <li onClick={() => {document.getElementById("services").scrollIntoView({  behavior: "smooth"});setShowMenu(false)}}>
            Services
          </li>

          <li onClick={() => {document.getElementById("contact").scrollIntoView({  behavior: "smooth"});setShowMenu(false);}}>
            Contact
          </li>

          <li onClick={() => { document.getElementById("faq").scrollIntoView({   behavior: "smooth" }); setShowMenu(false);}}>
            FAQ's
          </li>

        </ul>
      )}
    </nav>
  );
}

export default Navbar;