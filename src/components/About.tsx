import src1 from "../assets/image.png";
import src2 from "../assets/image copy.png";
import src3 from "../assets/image copy 2.png";

const About = () => {
  return (
    <section className="about">
      <h1 className="about__title">Termiz tuman 15-maktab</h1>
      <p className="about__lead">
      </p>
      <div className="about__pics">
        <img src={src1} alt="" className="about__pic" />
        <img src={src2} alt="" className="about__pic" />
        <img src={src3} alt="" className="about__pic" />
      </div>
    </section>
  );
};

export default About;
