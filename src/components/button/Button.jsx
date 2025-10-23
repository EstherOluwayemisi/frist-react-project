import {useState} from 'react';

const Button = () =>{

const [count,setCount] = useState(0);

const Increment = () => {
    setCount((prev) => prev + 1)
    console.log(count)
}
const Decrement = () => {
    setCount((prev) => prev - 1)
    console.log(count)
}
//  UPDATE
const [user,setUser] = useState({
    name: "Esther",
    age : 10
})
    const updateUser = () => {
        setUser ((user) =>( {
            ...user,
            name : "Oluwayemisi"
    }))
}
return(
    <div>
        <p>{count}</p>
        <p>{user.name}</p>
        <button onClick = {Increment}>Increment</button>
         <button onClick = {Decrement}>Decrement</button>
         <button onClick = {updateUser}>updateUser</button>
    </div>
)
}
export default Button;