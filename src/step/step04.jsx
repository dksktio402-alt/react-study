import React, { useEffect, useState } from 'react'

/*
    [ useEffect ]
    컴포넌트가 렌더링될때마다 특정 작업을 수행하도록 할 수 있는 HOOK
    함수와 비슷한데 함수는 실행되는 시점이 정해져있지만,
    useEffect는 컴포넌트가 렌더링될때마다 실행
*/

const Step04 = () => {
    const [ count, setCount ] = useState(0);

    useEffect(()=>{
        // 컴포넌트가 렌더링될 때마다 실행
        console.log('컴포넌트가 렌더링됨');

        // 선택사항 : 컴포넌트가 언마운트되기 전이나 업데이트되기 전 실행
        return () => {
            console.log('클린업: 컴포넌트가 언마운트 혹은 업데이트 전 실행')
        }
    }); //Dependancy가 없으면 컴포넌트가 렌더링될 때마다 실행

    return (
        <>
            <p>카운트 : {count}</p>
            <button onClick={()=>setCount(count+1)}>카운트증가</button>
        </>
    )
}

export default Step04