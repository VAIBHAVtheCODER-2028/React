import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  const[counter,setCounter]=useState(15)

//  let counter=10

  const addValue=()=>{
    //counter=counter+1;
    if(counter<20){
      setCounter(counter+1);
    }
    console.log("clicked",counter);
  }
  
  const removeValue=()=>{
    if(counter>0){
      setCounter(counter-1);
    }
  }
  return (
    <>
      <h1>Chai aur React</h1>
      <h2>Counter Value: {counter}</h2>

      <button
      onClick={addValue}>Add Value</button> {/*we are not executing the addValue function here by passing it as addValue() , because we want it to process on clicking the button*/}
      <br/>
      <button
      onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App

//We created a basic project and understood the concept of hooks here