import React, { useRef, useState } from 'react'

const Step03 = () => {
    const toggleRef = useRef(false);
    const [isVisible, setIsVisible] = useState(false);

    const toggleVi = () => {
        toggleRef.current = !toggleRef.current;
        setIsVisible(toggleRef.current);
    }
  return (
    <>
    <button onClick={toggleVi}>토글</button>
    {isVisible && <div>표시됨</div>}
    </>
  )
}

export default Step03