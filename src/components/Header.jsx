import logo from "../assets/images/svg/logo.svg";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-wrapper">
          <a href="#">
            <img className="logo" src={logo} alt="logo" />
          </a>
          <div className="header-right">
            <nav className="nav">
              <ul className="nav-list">
                <li className="nav-item">Home</li>
                <li className="nav-item">How it works</li>
                <li className="nav-item">What we do</li>
                <li className="nav-item">Who we help</li>
                <li className="nav-item">Resources</li>
              </ul>
            </nav>
            <button className="login-btn main-btn">login</button>
            <button className="contact-btn main-btn">Talk to an Expert</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
