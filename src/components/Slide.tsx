import sliderImageSource from "../assets/image copy 6.png";
import { PiArrowCircleRightThin } from "react-icons/pi";

const Slide = () => {
  return (
    <div className="slide">
      <div className="slide__content">
        <h2 className="slide__title">15-maktab</h2>
        <p className="slide__lead">
          Termiz tumanidagi 15-maktabga hush kelibsiz.
        </p>
        <a href="#" className="slide__link">
          More
          <PiArrowCircleRightThin className="slide__arrow" />
        </a>
      </div>
      <img src={sliderImageSource} alt="slide photo" className="slide__image" />
    </div>
  );
};

export default Slide;
