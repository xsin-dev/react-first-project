import whySwitchImg1 from "../assets/images/png/why-switch-img1.png";
import whySwitchImg2 from "../assets/images/png/why-switch-img2.png";
import whySwitchImg3 from "../assets/images/png/why-switch-img3.png";
const WhySwitch = () => {
  return (
    <section className="why-switch">
      <div className="container">
        <div className="why-switch__wrapper">
          <h2 className="main-title">Why Switch?</h2>
          <div className="content__cards">
            <div className="content__card">
              <img
                src={whySwitchImg1}
                alt=""
                className="content__card-img"
              />
              <h3 className="content__card-title">Powerful software</h3>
              <p className="content__card-text">
                Included in our service, each customer gets in-house software to
                access live <a href="#">financial dashboards</a> and real-time
                management reports.
              </p>
            </div>
            <div className="content__card">
              <img
                src={whySwitchImg2}
                alt=""
                className="content__card-img"
              />
              <h3 className="content__card-title">Powerful software</h3>
              <p className="content__card-text">
                Stay on top of your working capital, <a href="#">taxes</a>, and
                cashflow, to ensure your business is performing at its best.
              </p>
            </div>
            <div className="content__card">
              <img
                src={whySwitchImg3}
                alt=""
                className="content__card-img"
              />
              <h3 className="content__card-title">Powerful software</h3>
              <p className="content__card-text">
                Expect the best from us. Get a dedicated finance team that will
                handle all your accounting, R&D credits and CFO needs.
              </p>
            </div>
          </div>
          <button className="purple-btn main-btn">
            Discover what we do
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhySwitch;
