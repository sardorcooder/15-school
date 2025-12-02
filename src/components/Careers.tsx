import imgSrc from "../assets/image copy 10.png";

const Careers = () => {
  return (
    <div className="container">
      <div className="careers">
        <div className="careers__content">
          <h2 className="careers__title title-h2">Karyeralar</h2>
          <p className="careers__text">
Biz doimiy ravishda maqsadimizga erishishda yordam beradigan, motivatsiyaga ega va ishiga mehr qo‘ygan akademik hamda ma’muriy mutaxassislarni jamoamizga qo‘shilish uchun izlaymiz.
          </p>
          <a href="#" className="careers__more">
            Vakansiyalar
          </a>
        </div>
        <img src={imgSrc} alt="" className="careers__image" />
      </div>
    </div>
  );
};

export default Careers;
