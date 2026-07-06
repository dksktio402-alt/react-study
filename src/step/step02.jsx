import React, { useRef } from 'react';

/*
  useRef 사용법 2. Animation 제어
*/

const Step02 = () => {
  const animationRef = useRef(null);
  return (
    <>
      <div ref={animationRef} className='box w-20 h-20 bg-red-500 opacity-0 ml-0'></div>
      <button onClick={()=>animationRef.current.classList.add('animate')}>START</button>
    </>
  )
}

export default Step02