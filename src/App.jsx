import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const[score,setScore]=useState(0);
  const[ball,setBall]=useState(0);
  const[over,setOver]=useState(0);
  const[wicket,setWicket]=useState(0);

  const run=(runs)=>{
    if(wicket>10)
    {
     setScore(score=>score+runs);
     setBall(bowling=>bowling+1);
    }
  }

    const out=()=>{
       if(wicket<10)
        {
          setWicket(prev=>prev+1);
          setBall(bowling=>bowling+1);
        }
  }

   useEffect(()=>{
    if (ball>=6) {
      setOver(overs=>overs+1);
      setBall(0);
    }
  },[ball]);
  return (
  <>
  
     <div id='box'>
      
      <h1>Cricket Score Board</h1>
      <div id='info'>       
              <label>Score:</label>
              <span>{score}</span>
              
              <label>Ball:</label>
              <span>{ball}</span>
              
              <label>Over:</label>
              <span>{over}</span>
             
              <label>Wicket:</label>
              <span>{wicket}</span>
             
      </div>
        <div id='buttons'>
            <button onClick={()=>run(1)}>1 Run</button>
            <button onClick={()=>run(2)}>2 Run</button>
            <button onClick={()=>run(3)}>3 Run</button>
            <button onClick={()=>run(4)}>4 Run</button>
            <button onClick={()=>run(6)}>6 Run</button>
        </div>

        <div id='out'>
          <button id='wic' onClick={out}>Wicket</button>
        </div>
      </div>

  </>
  )
}

export default App
