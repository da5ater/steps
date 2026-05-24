import { useState } from 'react';
import './index.css'

const messages = {
  1: ' Do this',
  2: ' Do that',
  3: ' Do something else'
}


function Button({ onClick, children , textColor , bgColor }) {
  const style = { backgroundColor: bgColor , color:textColor };
  return (
    <button className='prev' style={style} onClick={onClick}>
      {children}
    </button>
  )
}


function Step({ number, children }) {
 return (<div className='message'>
  <h2>
    Step {number} of 3
  </h2>
   {children}
</div>)
}


function Steps({ step }) {
  return (
    <div className=' numbers'>
      <div className={`${step >= 1 ? 'active' : ''}`}>1</div>
      <div className={`${step >= 2 ? 'active' : ''}`}>2</div>
      <div className={`${step >= 3 ? 'active' : ''}`}>3</div>
    </div>
  )
}


function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  
  const style = { backgroundColor: "#7950f2" , color:"#fff" };
  
  function handleNext() {
    if (step < 3) {
      setStep(step + 1);
    }
  }

  function handlePrevious() {
    if (step > 1) {
      setStep(step - 1);
    }
  }
  
  
  return (
    <div className='app'>
      <Button
        textColor="#fff"
        bgColor="#7950f2"

        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? '×' : '📂'}
      </Button>
    
{    isOpen &&
    <div className='steps'>App
    
    <Steps step={step}/>
    

    <Step number={step} >
      {messages[step]}
    </Step>
    <div className='buttons'>
      <Button
        textColor="#fff"
        bgColor="#7950f2"
        onClick={handlePrevious}
      >
        <span >
        Previous
        👈️
        </span>
      </Button>
       

      
      <Button
        textColor="#fff"
        bgColor="#7950f2"
        
        onClick={handleNext}
      >
        <span role="img" aria-label="next">
          Next
          👉️
        </span>
      </Button>
    </div>
    </div>
}
 </div>
  )
}

export default App