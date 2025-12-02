import { FaEnvelopeOpenText } from "react-icons/fa";
import { IoCallSharp, IoLocation } from "react-icons/io5";
import { PiInstagramLogoLight, PiTelegramLogoLight, PiYoutubeLogoLight } from "react-icons/pi";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__flexbox">
        <div className="footer__inner">
          <div className="footer__logo-wrap">
            <a href="#" className="footer__logo">
              15-maktab
            </a>
          </div>
          <div className="footer__parts">
            <div className="footer__part">
              <div className="footer__navigation footer__navigation--mb">
                <a
                  href="https://yandex.uz/maps/-/CHHlRPoN"
                  className="footer__link footer__link--flex footer__link--flex-map"
                  target="_blank"
                >
                  <span className="footer__link-circle">
                    <IoLocation />
                  </span>
                  <span className="footer__link-text">
                    Surrhandaryo Termiz tuman 15-maktab
                  </span>
                </a>
                <a
                  href="tel:+998554520922"
                  className="footer__link footer__link--flex"
                >
                  <span className="footer__link-circle">
                    <IoCallSharp />
                  </span>
                  <span className="footer__link-text">+998990009900</span>
                </a>
                <a
                  href=""
                  className="footer__link footer__link--flex"
                >
                  <span className="footer__link-circle">
                    <FaEnvelopeOpenText />
                  </span>
                  <span className="footer__link-text"></span>
                </a>
              </div>
              <div className="footer__social">
                <a
                  target="_blank"
                  href=""
                  className="footer__link footer__link--social"
                >
                  <PiInstagramLogoLight />
                </a>
                <a
                  target="_blank"
                  href=""
                  className="footer__link footer__link--social"
                >
                  <PiTelegramLogoLight />
                </a>
                <a
                  target="_blank"
                  href=""
                  className="footer__link footer__link--social"
                >
                  <PiYoutubeLogoLight />
                </a>
              </div>
            </div>
            <div className="footer__part">
              <div className="footer__navigation">
                <a href="#" className="footer__link">
                  About
                </a>
                <a href="#" className="footer__link">
                  Groups
                </a>
                <a href="#" className="footer__link">
                  Teachers
                </a>
                <a href="#" className="footer__link">
                  Contact
                </a>
              </div>
            </div>
          </div>
          <p className="footer__text footer__text--desktop">
            &copy; 2025 Termiz tumanidagi 15-maktab.
          </p>
        </div>
        <div className="footer__map">
          <a
            className="footer__map-link"
            href=""
          >
            15-maktab
          </a>
          <iframe
            className="footer__map-iframe"
            src="https://yandex.com/map-widget/v1/?um=constructor%3A84d364965e249305af49b7335000e26c69357c8f3904a552961e890ffe73741f&amp;source=constructor" width="500" height="400" 
            allowFullScreen={true}
          ></iframe>
        </div>
        <p className="footer__text--mobile">
         &copy; 2025 Termiz tumanidagi 15-maktab.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
