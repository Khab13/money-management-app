import "./Finance.css";
import img from "../assets/images/png/finance-img1.png";
import img2 from "../assets/images/png/finance-img2.png";
import { Button } from "../assets/shared/Button/Button";

export const Finance = () => {
  return (
    <section>
      <div className="container">
        <div className="finance-row">
          <div className="finance-img">
            <img src={img} alt="finance-img1" />
          </div>

          <div className="finance-desc">
            <h2 className="finance-desc-h2">
              How a Financial Control App Helps You Save Money
            </h2>
            <p className="finance-desc-p">
              In today’s digital age, protecting your files is more important
              than ever. Whether it’s personal documents, business files, or
              sensitive data, ensuring they are safe from unauthorized access,
              accidental loss, or malicious attacks is critical. With increasing
              cyber threats and data breaches, having strong file security
              features can save you from potential risks and maintain your
              privacy. This blog post covers the essential features you need to
              keep your files safe and secure, helping you stay one step ahead
              of potential threats.
            </p>
            <Button text="Learn more" />
          </div>
        </div>

        <div className="finance-row">
          <div className="finance-img finace2-1">
            <img src={img2} alt="finance-img1" />
          </div>

          <div className="finance-desc finace2-2">
            <h2 className="finance-desc-h2">
              Maximize Savings with a Financial Control App
            </h2>
            <p className="finance-desc-p">
              With the rise of cybercrime and increased reliance on digital
              platforms, safeguarding your files is no longer an option—it’s a
              necessity. From financial records to personal photos and work
              documents, everything we value is stored digitally. A lack of
              proper file security can lead to data breaches, financial loss, or
              even identity theft. This is why understanding and implementing
              the right file protection features is crucial for both individuals
              and businesses. In this guide, we explore the key features that
              will help keep your data secure and give you peace of mind.
            </p>
            <Button text="Learn more" />
          </div>
        </div>
      </div>
    </section>
  );
};
