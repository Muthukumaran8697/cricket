import React, { useEffect, useState } from "react";

export default function Cricket(){
    
    let Runspossible = [
        {
            run: 0,
            possible: [
                { id: 1, des: "dot ball" },
                { id: 2, des: "Straight to the fielder" },
                { id: 3, des: "Left the ball" },
                { id: 4, des: "out"}
            ]
        },
        {
            run: 1,
            possible: [
                { id: 1, des: "Easy single" },
                { id: 2, des: "Straight to the fielder" },
                { id: 3, des: "Single between the wickets" }
            ]
        },
        {
            run: 2,
            possible: [
                { id: 1, des: "To the mid wicket" },
                { id: 2, des: "Catch drop" },
                { id: 3, des: "Good run between the wickets" }
            ]
        },
        {
            run: 3,
            possible: [
                { id: 1, des: "Overthrow" },
                { id: 2, des: "Good run between the wickets" },
                { id: 3, des: "Left the ball" }
            ]
        },
        {
            run: 4,
            possible: [
                { id: 1, des: "Boundary to the cover" },
                { id: 2, des: "Keeper missed and went to boundary" },
                { id: 3, des: "Cover drive" }
            ]
        },
        {
            run: 5,
            possible: [
                { id: 1, des: "Overthrow" },
                { id: 2, des: "Keeper helmet" }
            ]
        },
        {
            run: 6,
            possible: [
                { id: 1, des: "Straight six!!!" },
                { id: 2, des: "Catch drop and went for six" },
                { id: 3, des: "Six 110m" }
            ]
        }
    ];
    const [runs,setRuns]=useState(0)
    const [runsposs]=useState([0])
    const [wicket,setWicket]=useState(0)
    const [teamAOver,setTeamAOver]=useState(0)
    const [teamABall,setTeamABall]=useState(0)



  const [runsB,setRunsB]=useState(0)
  const [runspossB]=useState([])
  const [wicketB,setWicketB]=useState(0)
  const [teamStart,setTeamStart]=useState(false)
  const [teamBOver,setTeamBOver]=useState(0)
    const [teamBBall,setTeamBBall]=useState(0)
 
  const [result,setResult]=useState(false)
  
 
    useEffect(()=>{
        const intervalId = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * Runspossible.length);
            setRuns((prev)=>prev + Runspossible[randomIndex].run)
            const randomIndexposs = Math.floor(Math.random() * Runspossible[randomIndex].possible.length);
            if(Runspossible[randomIndex].possible[randomIndexposs].des == "out"){
               
                setWicket(prev => {
                    const newWicketCount = prev + 1;
                    if (newWicketCount == 10) {
                        clearInterval(intervalId);
                        setTeamStart(true)
                    }
                    return newWicketCount;})
            }
            let overs = Math.floor(runsposs.length / 6);
            let balls = runsposs.length % 6;
            if (runsposs.length !=0 && balls == 0) {
                overs -= 1;
                balls = 6;
                if(overs==20){
                    overs=19
                    balls=6
                }
              }
              setTeamAOver(overs)
              setTeamABall(balls)
           
           
            let obj={}
            obj.run=Runspossible[randomIndex].run
            obj.desc=Runspossible[randomIndex].possible[randomIndexposs].des
            obj.over=overs +"."+ balls
            runsposs.unshift(obj)
            
            if (wicket >= 10 || overs == 19 && balls==6){
                clearInterval(intervalId);
                setTeamStart(true)
              }
          }, 500); 
      
          return () => clearInterval(intervalId);
    },[])

    useEffect(()=>{
        if(teamStart){
        const intervalIdA = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * Runspossible.length);
            setRunsB(prev => {
                const newRunsB = prev + Runspossible[randomIndex].run;
                if (newRunsB > runs) {
                    clearInterval(intervalIdA);
                    setResult(true)
                }
                return newRunsB;})
            const randomIndexposs = Math.floor(Math.random() * Runspossible[randomIndex].possible.length);
            if(Runspossible[randomIndex].possible[randomIndexposs].des == "out"){
                setWicketB(prev => {
                    const newWicketCount = prev + 1;
                    if (newWicketCount === 10) {
                        clearInterval(intervalIdA);
                        setResult(true)
                    }
                    return newWicketCount;})
            }
            let overs = Math.floor(runspossB.length / 6);
            let balls = runspossB.length % 6;
            if (runspossB.length !=0 && balls == 0) {
                overs -= 1;
                balls = 6;
                if(overs==20){
                    overs=19
                    balls=6
                }
              }
              setTeamBOver(overs)
              setTeamBBall(balls)
           
            let obj={}
            obj.run=Runspossible[randomIndex].run
            obj.desc=Runspossible[randomIndex].possible[randomIndexposs].des
            obj.over=overs +"."+ balls
            runspossB.unshift(obj)
            if (wicketB >= 10 || overs == 19 && balls==6){
                clearInterval(intervalIdA);
                setResult(true)
              }
          }, 500); 
      
          return () => clearInterval(intervalIdA);
        }
    },[teamStart])

    return(
        <>
        <h2>Total Runs Team A {runs} runs - Wickets {wicket} -{teamAOver == 19 && teamABall==6  ? "Overs ended" : ` Overs ${teamAOver}.${teamABall}`}</h2>
        {teamStart && <h2>Total Runs Team B {runsB} runs - Wickets {wicketB} -{teamBOver == 19 && teamBBall==6 ?  "Overs ended" : ` Overs ${teamBOver}.${teamBBall}`}</h2>}
        {!result ? teamStart && <h2>Team B needs {runsB - (runs +1)} runs to win from {120 - runspossB.length} balls</h2> :<h2>{runsB>runs ?`Team B won by ${10 - wicketB}` : runsB!=runs ? `Team A won by ${runs-runsB} runs `:"Match draw"}</h2>}
        {teamStart && runspossB.map((data)=>(<>
        <div className="para">
        <p style={{ display: 'inline'}}>{data?.over}</p>
        <p style={{ display: 'inline', marginLeft:"30px"  }}>{data?.run}</p>
        <p style={{ display: 'inline', marginLeft:"30px" }}>{data?.desc}</p>
        </div>
        </>))}
        {runsposs.map((data)=>(<>
        <div className="para">
        <p style={{ display: 'inline'}}>{data?.over}</p>
        <p style={{ display: 'inline', marginLeft:"30px"  }}>{data?.run}</p>
        <p style={{ display: 'inline', marginLeft:"30px" }}>{data?.desc}</p>
        </div>
        </>))}
        </>
    )
}