import {useState} from "react";
const Kittu = () => {
    const [count, setCount] = useState(0);
    const [liked,setliked] = useState(false);

    const Riya = () => {
        if (!liked) {
            setliked(true);
            setCount(count + 1);
        }
        else {
            setliked(false);
            setCount(count - 1);

        }
    }
    return (
        <div> <button onClick = {Riya}> 
        {liked ? "💜" : "🤍like plz"}
        </button>
        <h1> count: {count}</h1>
        </div>
    )
}
export default Kittu;