import "./Footer.css";
import logfooter from "../assets/images/svg/logfooter.svg";
import facebook from "../assets/images/svg/facebook.svg";
import beicon from "../assets/images/svg/beicon.svg";
import Icon from "../assets/images/svg/Icon.svg";
import inicon from "../assets/images/svg/inicon.svg";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <div className="footer-logo">
            <img src={logfooter} alt="Logo" />
          </div>
          <p className="footer-text">
            Profile is a platform that helps freelancers manage their finances
            by offering tools for budgeting, saving, and tracking income. It
            also provides credit-building and financial insights to support
            better financial health.
          </p>
        </div>
        <div className="footer-col">
          <h3>Service</h3>
          <ul>
            <li>UI UX Design</li>
            <li>Font End Development</li>
            <li>Back End Development</li>
            <li>WordPress Development</li>
            <li>Webflow</li>
            <li>Framer</li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Menu</h3>
          <ul>
            <li>About me</li>
            <li>Privacy Policy</li>
            <li>Terms Condition</li>
            <li>Contact me</li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact me</h3>
          <p>+ (555) 123-7890</p>
          <p>Jaxonreed@emaple</p>
        </div>
      </div>
      <div className="bottom-footer">
        <div className="footer-copy">
          <p>©2024 Design by design.samiul@gmail.com</p>
        </div>
        <div className="footer-social">
          <span>Follow me</span>
          <div className="social-icons">
            <img src={facebook} alt="first" />
            <img src={beicon} alt="second" />
            <img src={Icon} alt="third" />
            <img src={inicon} alt="fourh" />
          </div>
        </div>
      </div>
    </footer>
  );
}
