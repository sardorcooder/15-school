import teamData from "../data/teamData";

const Team = () => {
  return (
    <section className="team">
      <div className="container">
        <div className="team__textbox">
          <h2 className="team__title title-h2">O'qituvchilar haqida ma'lumot.</h2>
          <p className="team__subtitle">
          Bizning 15-maktabimizda juda ko'p talantli o'quvchilar o'qiydi va professional o'qituvchilar shu bilan birgalikda zo'r kadrlar ish yuritib kelmoqda.
          </p>
          <a href="#" className="team__more">
            Hamma o'qituvchilar ma'lumoti.
          </a>
        </div>
      </div>
      <div className="members">
        <div className="members__inner">
          {teamData.map((m) => (
            <article className="member">
              <img src={m.image} alt="team member" className="member__image" />
              <div className="member__box">
                <h3 className="member__name">{m.name}</h3>
                <p className="member__info">{m.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
