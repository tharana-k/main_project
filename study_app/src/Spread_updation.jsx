import React, { useState } from 'react'
import { Button } from 'react-bootstrap';

 const Spread_updation = () => {
    const [first, setfirst] = useState({name:"jhon",age:"24",place:"kannur",salary:"40000"});
    const add = ()=>{
        setfirst((prevobj)=>({...prevobj,salary:3,age:67})) 
    }
  return (
    <div>
<>
<h1>{first.name}</h1>
<h1>{first.age}</h1>
<h1>{first.place}</h1>
<h1>{first.salary}</h1>
<Button onClick={add}>click</Button>
</>



    </div>
  )
}
export default Spread_updation