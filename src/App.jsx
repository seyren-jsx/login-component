import Avatar from "./assets/avatar-jessica.jpeg";
import { SOCIAL_LINKS } from "./constants/constants";

const App = () => {
  return (
    <main className="social-main">
      <article className="social-card">
        <img
          src={Avatar}
          alt="Jessica Randall avatar"
          className="social-profile-picture"
        />
        <div className="social-info">
          <h1 className="social-name">Jessica Randall</h1>
          <p className="social-location">London, United Kingdom</p>
        </div>

        <p className="social-phrase">"Front-end developer and avid reader."</p>

        <div className="social-button-container">
          {SOCIAL_LINKS.map(({ title, id, href }) => (
            <a id={id} key={id} href={href} className="social-primary-button">
              {title}
            </a>
          ))}
        </div>
      </article>
    </main>
  );
};

export default App;
