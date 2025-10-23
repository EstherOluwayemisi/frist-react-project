import { useState } from 'react';
import "./List.css"
function List() {
const [listValue] = useState ( [
         {
   id:1, name:"Iphone", price:300000, 
    discount:10, color:"black"},

   {id:2, name:"Samsung",price:40000, 
    discount:30, color:"brown"},

      {
        id:3, name:"Itel",price:500000, 
    discount:30, color:"brown" } 
]) 
return(
<div >
    {listValue.map((val) =>(
        <div className= "container" key= {val.id}>
            <div >
        <strong>Name:</strong>
        <p>{val.name}</p>
        </div>
<div>
    <strong>
        price:</strong>
<p>{val.price}</p>
        </div>

        <div>
    <strong>
        Discount:</strong>
<p>{val.discount}</p>
        </div>

             <div>
    <strong>
        color:</strong>
<p>{val.color}</p>
        </div>
</div>
    ))} 
</div>  
) }
export default List