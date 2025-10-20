import frizzenti from "../assets/images/svg/frizzenti.svg";
import remy from "../assets/images/svg/remy.svg";
import feel from "../assets/images/svg/feel.svg";
import manyone from "../assets/images/svg/manyone.svg";
import olio from "../assets/images/svg/olio.svg";
import buffer from "../assets/images/svg/buffer.svg";
import beam from "../assets/images/svg/beam.svg";
import fuel from "../assets/images/svg/fuel.svg";
import chaser from "../assets/images/svg/chaser.svg";

const Partners = () => {
  return (
    <section className="partners">
      <div className="container">
        <div className="partners-wrapper">
          <p className="partners-text">Join 200+ amazing companies</p>
          <div className="partners-images">
            <img src={frizzenti} alt="frizzenti" className="partners-logo" />
            <img src={remy} alt="remy" className="partners-logo" />
            <img src={feel} alt="feel" className="partners-logo" />
            <img src={manyone} alt="manyone" className="partners-logo" />
            <img src={olio} alt="olio" className="partners-logo" />
            <img src={buffer} alt="buffer" className="partners-logo" />
            <img src={beam} alt="beam" className="partners-logo" />
            <img src={fuel} alt="fuel" className="partners-logo" />
            <img src={chaser} alt="chaser" className="partners-logo" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
