import {useState,useRef} from 'react';
import ResultModal from './ResultModal.jsx';
export default function TimmerChallenge({title,targetTime}){

    const timer =useRef();
    const dialog =useRef();
    const [timeRemaining,setTimeRemaining] =useState(targetTime *1000)
    const [isActive, setIsActive] = useState(false); 

    if(timeRemaining<=0){
        clearInterval(timer.current);
        setTimeRemaining(targetTime * 1000);
        dialog.current.showModal();
        setIsActive(false);
    }
    

    function handleStart(){
        setIsActive(true);
        timer.current = setInterval(()=>{
            setTimeRemaining(preTimeRemaining => preTimeRemaining - 10)
        },10)
    }
    
    function handleStop(){
        setIsActive(false);
        dialog.current.showModal();
        clearInterval(timer.current)
    }

    return(
        <>
        <ResultModal ref={dialog} targetTime={targetTime} timeRemaining={timeRemaining}/>
        <section className="challenge">
            <h2>{title}</h2>
            
            <p className="challenge-time">
                {targetTime} second {targetTime>1?'s':''}
            </p>
            <p>
                <button onClick={isActive ?handleStop : handleStart}>
                    {isActive?'stop':'start'} Challenge
                </button>
            </p>
            <p className={isActive?'active':undefined}>
               {isActive ?'Time is running' :'Timer inactive'}
            </p>
        </section>
        </>
    )

}