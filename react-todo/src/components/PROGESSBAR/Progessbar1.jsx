import React, { useEffect, useState } from 'react'
import './index.css'

function Progessbar1({ percentage }) {
  const [per, setPer] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
    //   setPer(percentage);
      setPer(Math.min(100, Math.max(percentage,0)));
    }, 0);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className='outer'>
      <span>{per}%</span>
      <div className='inner' style={{ width: `${per}%` }}></div>
    </div>
  );
}

export default Progessbar1;
