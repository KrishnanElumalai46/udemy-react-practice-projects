export default  function ResultModal({ref ,timeRemaining,targetTime}){

    const result = timeRemaining <=0;
    const formateRemainingTime = (timeRemaining/1000).toFixed(2);
    const score =Math.round((1 - timeRemaining/(targetTime*1000))*100);
    return(
        <dialog ref={ref} className="result-modal" >
           {result && <h2>you lost</h2>}
           {!result && <h2>Your Score :{score}</h2>}
            <p>
                target time was <strong>{targetTime} seconds</strong>
            </p>
            <p>
                you stop the timmer <strong>{formateRemainingTime} seconds left.</strong>
            </p>
            <form method="dialog" >
                <button>Close
                </button>
            </form>
        </dialog>
    );
}