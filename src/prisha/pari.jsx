import {useState} from "react";
const Hari = () => {
    const [count, setCount] = useState(0);
    const inc = () => {
        setCount((prev) => prev+1);
    }
    return(
        <div>
            <button onClick={inc}>💙 </button>
            <h1> count: {count}</h1>
        </div>
    )
}
export default Hari;