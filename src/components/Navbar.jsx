

function Navbar() {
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
        <button className="menuicon">☰</button>
    </nav>
  );
}

export default Navbar;