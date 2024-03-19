import React, { useState } from 'react'
import { Button } from 'react-bootstrap'

const Ternaryoperataor = () => {
const [showtext,setshowtext]=useState(true);
const bg ={
    backgroundColor:"black" 
}
const bg1 ={
    backgroundColor:"white" 
}
  return (
    <div style={showtext?bg:bg1}>
{showtext?<h1>iam a ternary operator</h1>:<h1>not a ternaryoperator</h1>}
<Button onClick={()=>setshowtext(!showtext)}>{showtext?"hide":"show"}</Button>
    </div>
  )
}

export default Ternaryoperataor