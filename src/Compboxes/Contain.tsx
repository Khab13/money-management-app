import "./Contain.css";
import mountain from "../assets/images/png/mountain.png";
import girl from "../assets/images/png/girl.png";
import rock from "../assets/images/png/rock .png";
import { Button } from "../assets/shared/Button/Button";

export function Contain() {
  return (
    <section className="container">
      <div className="text-button">
        <div className="text">
          <h1>Blog & News</h1>
        </div>
        <Button text='View More'/>
      </div>  
      <div className="boxes">
        <div className="first-box">
          <img src={mountain} alt="Mountain" />
          <h2>Importance of Data Protection</h2>
          <p>
            Harness the power of the sun with our comprehensive solar panel
            installations and maintenance services.
          </p>
        </div>
        <div className="second-box">
          <img src={girl} alt="Girl" />
          <h2>Importance of Data Protection</h2>
          <p>
            Harness the power of the sun with our comprehensive solar panel
            installations and maintenance services.
          </p>
        </div>
        <div className="third-box">
          <img src={rock} alt="Rock" />
          <h2>Solar EnerImportance of Data Protectiongy Solutions</h2>
          <p>
            Harness the power of the sun with our comprehensive solar panel
            installations and maintenance services.
          </p>
        </div>
      </div>
    </section>
  );
}
