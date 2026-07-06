import React, { useEffect, useState } from 'react'

/*
    useEffect 사용법2
    의존성배열(Dependency Array)을 사용하는 예제
*/
const Step05 = () => {
    const [count, setCount] = useState(0);
    const [like, setLike] = useState(0);

    useEffect(()=>{
        // count 값이 변경될때만 실행
        console.log(`카운트가 ${count}로 변경되었습니다.`);
    }, [count]);

    return (
        <>
            <p>카운트: {count}</p>
            <button onClick={()=>setCount(count+1)}>카운트 증가</button>
            <p>좋아요: {like}</p>
            <button onClick={()=>setLike(like+1)}>좋아요 증가</button>
        </>
    )
}

export default Step05