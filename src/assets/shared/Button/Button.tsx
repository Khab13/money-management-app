import "./Button.css";

interface ButtonName {
  text: 'Learn more' | 'View More' | 'Download Now' | 'Get Started';
  background?: string;
  padding?: string
  color?: string
}

export const Button = ({ text = 'Learn more', background = '#ffff', padding, color = "#333333"}: ButtonName) => {
  return <button className="btn" style={{background, padding, color }}>{text}</button>;
};
