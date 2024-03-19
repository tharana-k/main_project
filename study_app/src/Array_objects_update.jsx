import React, { useState } from 'react'
import { Button } from 'react-bootstrap'

export const Array_objects_update = () => {
const [first, setfirst] = useState([{name:"anu",age:20,place:"kannur"},{name:"anuja",age:30,place:"kozhikode"}])

const change=()=>{
    const update =[...first];
    update[0].name="arun";
    setfirst(update);
}
  return (
    <div>
{first.map((demo)=>
    <>
    <h1>{demo.name}</h1>

    </>
)}
    <Button onClick={change}>click</Button>

    </div>
  )
}
