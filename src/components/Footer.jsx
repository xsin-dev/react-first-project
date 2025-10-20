import footerLogo from "../assets/images/svg/footer-logo.svg";
import accaImage from "../assets/images/svg/acca-img.svg";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wrapper">
          <div className="footer__brand">
            <a href="#">
              <img src={footerLogo} alt="Logo" className="footer__logo" />
            </a>
            <p className="footer__brand-text">Your new finance team</p>
          </div>

          <div className="footer__nav">
            <div className="footer__column">
              <h4 className="footer__title">How it works</h4>
              <ul className="footer__list">
                <li className="footer__item">Hassle Free Switching</li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__title">What we do</h4>
              <ul className="footer__list">
                <li className="footer__item">Finance Teams</li>
                <li className="footer__item">Tax</li>
                <li className="footer__item">R&D Tax Credits</li>
                <li className="footer__item">A platform for success</li>
                <li className="footer__item">Software Integrations</li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__title">Who we help</h4>
              <ul className="footer__list">
                <li className="footer__item">Startups</li>
                <li className="footer__item">Small Business</li>
                <li className="footer__item">Medium Business</li>
                <li className="footer__item">CFO & Head of Finance</li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__title">Resources</h4>
              <ul className="footer__list">
                <li className="footer__item">Case Studies</li>
                <li className="footer__item">Blogs</li>
                <li className="footer__item">Guides</li>
                <li className="footer__item">Podcasts</li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__title">Company</h4>
              <ul className="footer__list">
                <li className="footer__item">About Us</li>
                <li className="footer__item">Careers</li>
                <li className="footer__item">Contact Us</li>
              </ul>
            </div>
          </div>

          <div className="footer__contact">
            <h4 className="footer__title">Speak to us</h4>
            <ul className="footer__list">
              <li className="footer__item">Call 020 4530 8432</li>
              <li className="footer__item">Refer a friend for £175</li>
              <li className="footer__item">Partner with us</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <p className="footer__item">© Accountancy Cloud 2021</p>
            <a className="footer__item" href="#">
              Privacy Policy & Cookies
            </a>
            <a className="footer__item" href="#">
              Terms of Service
            </a>
          </div>
          <div className="footer__logo-acca">
            <img src={accaImage} alt="ACCA Logo" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
