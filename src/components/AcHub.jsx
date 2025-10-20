import acHubImage from "../assets/images/png/ac-hub-img.png"

const AcHub = () => {
  return (
    <section className="ac-hub">
      <div className="container">
        <div className="ac-hub__wrapper">
          <div className="ac-hub__info">
            <h2 className="main-title">The AC Hub</h2>
            <p className="ac-hub__text">
              Explore our dedicated online resources. We've got the tips, tricks
              and online accounting know-how for business success.
            </p>
            <button className="purple-btn main-btn">Discover what we do</button>
          </div>
          <div className="ac-hub__image">
            <img src={acHubImage} alt="" className="ac-hub__img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcHub;
