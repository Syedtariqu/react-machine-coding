import React, { useEffect, useState } from 'react'
import './index.css'
function Progessbar({percentage = 50}) {
 const [per, setPer] = useState(0);


 useEffect(()=>{
setTimeout(() => {
    setPer(percentage);
}, 500);

 },[percentage])


  return (

    <div className='outer'>
   
 <span>{per}%</span>
    <div className='inner' style={{ width: `${per}%` }}>
    </div>
    </div>

  )
}

export default Progessbar