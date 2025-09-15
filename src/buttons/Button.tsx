
import type { ReactNode } from 'react';
import './Button.css'
interface ButtonProps {
    children?:ReactNode;
  title?: string;
  variant?: "primary" | "secondary" | "slider";
 onClick?:()=>void;
 onMouseEnter?:()=>void;
 onMouseLeave?:()=>void;
}
export const Button=({children, title, variant, onClick,onMouseEnter, onMouseLeave}:ButtonProps)=>{

return(
<button  className={variant} onClick={onClick}  onMouseEnter={onMouseEnter}  onMouseLeave={onMouseLeave}>{title} {children} </button>
)
}