import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
const Usestate1 = () => {
    const[first,usefirst]=useState("tharana");
    const change = ()=>{
        usefirst("maya");
    }
    const colored ={
backgroundColor:"black",
color:"#ddd",

    }
  return (
    <div>
      <h1 style={{color:"red",fontWeight:900,fontSize:20}}>my name is {first}</h1>  
<p style={colored}>ghjghjghj</p>
<Button onClick={change}>click</Button>
<Button onClick={()=>usefirst("maya")}>click</Button>
    </div>
  )
}

export default Usestate1