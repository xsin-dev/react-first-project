import whyUsImage from "../assets/images/png/seventy-percent-img.png";

const WhyUs = () => {
  return (
    <section className="why-us">
      <div className="container">
        <div className="why-us__wrapper">
          <div className="why-us__image">
            <img src={whyUsImage} alt="" className="why-us-img" />
          </div>
          <div className="why-us__info">
            <h2 className="why-us__title">
              The best finance stack for entrepreneurs
            </h2>
            <p className="why-us__text">
              70% of companies switch to us from their DIY or legacy system.
              Now, get your bookkeeping, tax prep and CFO problems, solved.
              Complete our <a href="#">contact form</a>, and find out why 9 out of 10 customers
              recommend us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
