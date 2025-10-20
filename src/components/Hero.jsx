import heroImage from "../assets/images/png/hero-img.png"

const Hero = () => {
  return (
    <section className="hero">
        <div className="container">
            <div className="hero-wrapper">
                <div className="hero-info">
                    <h2 className="hero-info-title">Get your finances right</h2>
                    <p className="hero-info-text">Get your finances right with Accountancy Cloud. We offer the best accounting, R&D credits and CFO services for ambitious businesses who want to grow.</p>
                    <p className="hero-info-subtext">Switching to us is simple</p>
                    <button className="contact-btn main-btn">Talk to us</button>
                </div>
                <div className="hero-image">
                    <img className="hero-img" src={heroImage} alt="hero image" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero