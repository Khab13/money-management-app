import s from './Service.module.css'
import time from '../assets/images/svg/time.svg'
import boodgeting from '../assets/images/svg/boodgeting.svg'
import goals from '../assets/images/svg/goals.svg'
import bill from '../assets/images/svg/bill.svg'
interface Services{
icon:string;
title:string;
text:string;
}
export const Service=()=>{


    const service:Services[]=[
        {icon:time, title:"Expense Tracking", text:"Book flights, hotels, and rentals quickly in one app." ,},
        {icon:boodgeting, title:"Budgeting Tools", text:"Organize your entire trip effortlessly in a single place.",},
         {icon:goals, title:"Savings Goals", text:"Get instant updates on flight status and weather changes."},
         {icon:bill, title:"Bill Reminders", text:"Explore top attractions and dining options at your destination.",},
    
    ]
    return(
        <section className={s.services}>
            <div className="container">
                <div className={s.service}>
                    <div className={s.aboutService}>
                        <p>Service & Solution</p>
                        <h2>Essential Features of a Financial Control App</h2>
                    </div>
                    <div className={s.solution}>
                        {service.map((item,index)=>(
                             <div className={s.task} key={index}>
                            <img src={item.icon} alt="" />
                            <h4>{item.title}</h4>
                            <p>{item.text}</p>
                        </div>

                        ))}
                       
                    </div>
                </div>

            </div>
        </section>
    )
}