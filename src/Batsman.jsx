import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns]=useState(0);
    const [Four, setFour]=useState(0);
    const [six,setSix]=useState(0);
    const handleSingle=()=>{
        const newRun=runs+1;
        setRuns(newRun);
    }
    const handleFour =()=>{
        const newRun = runs+4;
        const updatedFour = Four+1;
        setFour(updatedFour)
        setRuns(newRun)
    }
    const handleSix =()=>{
        const newRun = runs+6;
        const upDateSix = six+1;
        setSix(upDateSix);
        setRuns(newRun);
    }
    
    return(
        <div>
            <h3>Player: Deshi Batsman</h3>
            {
                runs > 50 && <p>Your score: 50</p>
            }
            <p><small>Four: {Four}</small></p>
            <p><small>Six: {six}</small></p>
            <h1>Score: {runs}</h1>
            <button className="btn" onClick={handleSingle}>single</button>
            <button className="btn" onClick={handleFour}>four</button>
            <button className="btn" onClick={handleSix}>six</button>
        </div>
    )
}