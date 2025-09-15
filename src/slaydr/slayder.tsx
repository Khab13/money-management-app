import { Button } from "../buttons/Button";
import { useState } from "react";
import s from './slayder.module.css'
import person1 from '../assets/images/png/Frame1.png'
import person2 from '../assets/images/png/Frame2.png'
import person3 from '../assets/images/png/Frame3.png'
import star from '../assets/images/png/star.png'
import logoItem from '../assets/images/png/format_quote.png'
import whiteStrel from '../assets/images/svg/whitestrel.svg'
import blaskStrel from '../assets/images/svg/black_strel.svg'

interface Items {
  logo: string;
  title: string;
  text: string;
  star: string;
  imgPer: string;
  namePer: string;
}

export const Slayder = () => {
  const items: Items[] = [
    { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person1, namePer: "Tristan Parker" },
    { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person2, namePer: "Tristan Parker" },
    { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person3, namePer: "Tristan Parker" },
    { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person1, namePer: "Tristan Parker" },
     { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person1, namePer: "Tristan Parker" },
      { logo: logoItem, title: "Partnering with Samiul was a turning point for us", text: "Working with Samiul was a game-changer. He transformed our website's user experience, making it intuitive and visually stunning. Our customers love it!", star: star, imgPer: person1, namePer: "Tristan Parker" },
  ];
const [isHover, setIsHover] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerPage:number = 3;
  const cards:number=1 // чанд карточка якбора намоиш дода шавад

  const nextSlide = () => {
    if (currentIndex + cards < items.length) {
      setCurrentIndex(currentIndex + cards);
    }
  };

  const prevSlide = () => {
    if (currentIndex - cards >= 0) {
      setCurrentIndex(currentIndex - cards);
    }
  };

  return (
    <section className={s.theSlayder}>
      <div className="container">
        <div className={s.slayder}>
          <div className={s.aboutSlayder}>
            <p>Client Voices</p>
            <h2>Success Stories & Testimonials</h2>
          </div>

          <div className={s.mainSlayder}>
            {items.slice(currentIndex, currentIndex + cardsPerPage).map((item, index) => (
              <div className={s.item} key={index}>
                <img src={item.logo} alt="" />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <div className={s.star}>
                  <img src={item.star} alt="star" />
                  <img src={item.star} alt="star" />
                  <img src={item.star} alt="star" />
                  <img src={item.star} alt="star" />
                  <img src={item.star} alt="star" />
                </div>
                <div className={s.user}>
                  <img src={item.imgPer} alt="person" />
                  <span>{item.namePer}</span>
                </div>
              </div>
            ))}
          </div>

          <div className={s.btnSlayder}>
            <Button variant="slider" onClick={prevSlide} onMouseEnter={() => setIsHover(true)}  onMouseLeave={() => setIsHover(false)} >
               <img src={isHover ? whiteStrel : blaskStrel} alt="arrow" />
            </Button>

            <Button variant="slider" onClick={nextSlide} onMouseEnter={() => setIsHover(true)}  onMouseLeave={() => setIsHover(false)}>
               <img src={isHover ? whiteStrel : blaskStrel} alt="arrow" />
            </Button>

          </div>

        </div>
      </div>
    </section>
  );
};