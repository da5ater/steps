import { useState } from 'react';
import './index.css'

const messages = {
  1: 'Step 1: Do this',
  2: 'Step 2: Do that',
  3: 'Step 3: Do something else'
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
      <button className='close' onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? '×' : '📂'}
      </button>
    
{    isOpen &&
    <div className='steps'>App
    
    <div className=' numbers'>
      <div className={`${step >= 1 ? 'active' : ''}`}>1</div>
      <div className={`${step >= 2 ? 'active' : ''}`}>2</div>
      <div className={`${step >= 3 ? 'active' : ''}`}>3</div>
    </div>
    
    <p className='message'>Step {step} of 3 : {messages[step]}</p>

    <div className='buttons'>
      <button className='prev' style={ style} onClick={handlePrevious}>Previous</button>
      <button className='next' style={style}  onClick={handleNext} >Next</button>
    </div>
    </div>
}
 </div>
  )
}

export default App