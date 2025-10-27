// import './App.css'
import { useEffect, useState } from 'react'
import Progessbar from './components/PROGESSBAR/Progessbar'
import Progessbar1 from './components/PROGESSBAR/Progessbar1'
import Todo from './components/todo'
import TodoNormal from './components/TodoNormal'

function App() {



  // const [arr, setArr] = useState([30, 40 , 50, 60 , 70 , 80, 90 ,100])



  const [percentage , setPercentage] = useState(0);

useEffect(() => {
    const interval = setInterval(() => {
      setPercentage(prev => {
        // if (prev >= 100) return 0; // restart after 100
        return prev + 1;
      });
    }, 200);

    // cleanup function to stop interval when component unmounts
    return () => clearInterval(interval);
  }, []); // empty dependency → runs only once

  return (
    <>
    <div>
      {/* <Todo/> */}
      {/* <TodoNormal/> */}
 {/* <h4 style={{textAlign: 'center'}}>Progessbar</h4>
      {
        arr.map((item)=>{
          return(

   <Progessbar percentage={item} key={item}/>
          )
        })
      } */}



  <Progessbar1 percentage={percentage}/>
    </div>
    </>
  )
}

export default App
