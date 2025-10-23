import { useState } from "react"

function Button2 () {
const [count, setCount] = useState(0)
const Increment = () => 
{
setCount ((pev) => pev + 1)
console.log(count)
}

const Decrement = () =>{
    setCount ((pev) =>pev - 1)
    console.log(count)
}
return(
    <diV>
      <p>{count}</p> 
    <button onClick={Increment}>Increment</button>
    <button onClick={Decrement}>Decrement</button>
    </diV>
)
}
export default Button2