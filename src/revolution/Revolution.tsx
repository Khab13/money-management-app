import s from './Revolution.module.css'
import { Button } from '../assets/shared/Button/Button'
import poorMean from '../assets/images/png/poorMen.png'
import reachMean from '../assets/images/png/reachMean.png'
import flower1 from '../assets/images/png/flower1.png'
import flower2 from '../assets/images/png/flower2.png'
import logo1 from '../assets/images/svg/Logo1.1.svg'
import logo2 from '../assets/images/svg/Logo-1.svg'
import logo3 from '../assets/images/svg/Logo-2.svg'
import logo4 from '../assets/images/svg/Logo-3.svg'


export const Revolution=()=>{

    const logo:string[]=[logo1,logo2,logo3,logo4]

    return(
        <section className={s.revolution}>
            <div className="container">
               <div className={s.main}>
                 <div className={s.igm1}><img src={poorMean} alt="poormean" /></div>
                <div className={s.revolutionize}>
                    <img src={flower1} alt="flower1" />
                    <img src={flower2} alt="flower2" />
                    <h3>Revolutionize</h3> 
                    <span>your relationship</span> 
                    <h4>with money</h4>
                    <Button text='Get Started' padding='10px 20px'/>
                    </div>
                <div className={s.img2}> <img src={reachMean} alt="reachMean" /></div>
                <div className={s.logosCompany}>
                    {logo.map((item, index)=>(
                        <a href="" key={index}><img src={item} alt="logo1" /></a>
                    ))}
                  
                </div>

               </div>
            </div>
        </section>
    )
}