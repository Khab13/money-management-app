import "./Navigation.module.css";
import { Button } from "../assets/shared/Button/Button";
import logoImg from "../assets/images/svg/Logo2.svg";

export const Navigation = () => {
  const nav: string[] = ["Product", "Solution", "Pricing", "Abouts"];
  return (
    <nav>
      <div className="container">
        <div className='navbar'>
          <div className='logo'>
            <img src={logoImg} alt="" />
          </div>
          <div className='navigation'>
            <ul>
              {nav.map((nav1, index) => (
                <li key={index}>{nav1}</li>
              ))}
            </ul>
          </div>

          <div className='dowBtn'>
            <Button text="Download Now" background="#5E6054"  padding='10px 20px' color="#ffff" />
          </div>
        </div>
      </div>
      <hr />
    </nav>
  );
};
