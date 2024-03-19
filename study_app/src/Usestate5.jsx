import React, { useState } from 'react'
import { Button } from 'react-bootstrap';

const Usestate5 = () => {
    const[first,usefirst]=useState([{name:"harsha",place:"bnglre"},{name:"teena",place:"chennai"}])
    const change=()=>{
        const update1=[...first];
        update1[0].name="arpitha"
        usefirst( update1);
    }

  return (
    <div>
        {first.map((demo)=>
            <>
            <h1>{demo.name}</h1>
            <Button onClick={change}>Button </Button>
            </>
        )}


    </div>
  )
}
export default Usestate5;