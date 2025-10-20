import plansImage1 from "../assets/images/png/plans-img1.png";
import plansImage2 from "../assets/images/png/plans-img2.png";
import plansImage3 from "../assets/images/png/plans-img3.png";

const Plans = () => {
  return (
    <section className="plans">
      <div className="container">
        <div className="plans__wrapper">
          <h2 className="main-title plans-title">Plans built for growth</h2>
          <div className="content__cards">
            <div className="content__card">
              <img src={plansImage1} alt="" className="content__card-img" />
              <h3 className="content__card-title">Early stage startup</h3>
              <p className="content__card-text">
                Need your accounting system set up? Learn financial best
                practice and prime your business for the next stage of growth.
                We get you moving quickly with an accounting solution that does
                what you need.
              </p>
            </div>
            <div className="content__card">
              <img src={plansImage2} alt="" className="content__card-img" />
              <h3 className="content__card-title">Scale up</h3>
              <p className="content__card-text">
                Spend less time worrying about your finances and more time
                shaping your company’s future. Get your bookkeeping, R&D credits
                and CFO problems, solved.
              </p>
            </div>
            <div className="content__card">
              <img src={plansImage3} alt="" className="content__card-img" />
              <h3 className="content__card-title">High growth</h3>
              <p className="content__card-text">
                Gain the financial accuracy, visibility, and real-time analysis
                you need to make smarter decisions, drive efficiency, and
                achieve total organizational alignment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
