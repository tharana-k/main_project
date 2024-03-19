import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Newcontext } from './App'
import { Button, Form } from 'react-bootstrap'

export const Createpage = () => {
    const navigate1=useNavigate()
    const[data,setData] = useContext(Newcontext)
const [input,setinput]=useState({
    image:"",
name:"",
age:"",
qualification:""
})

const handleimagechange=(e)=>{
   const file=URL.createObjectURL(e.target.files[0])
   setinput({...input,image:file})

}
const handlechange=(e)=>{
    setinput({...input,[e.target.name]:e.target.value})
}
    const handlesubmit=(e)=>{
        e.preventDefault();
        const New =[...data,input];
      setData(New)
        navigate1(-1)
    }
  return (
    <div>
<Form onSubmit={handlesubmit}>

<Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>image</Form.Label>
        <Form.Control type="file" accept='/image*'  onChange={handleimagechange} name='image'  required/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>username</Form.Label>
        <Form.Control type="text" placeholder="Enter username"  onChange={handlechange} name='name'  required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Age</Form.Label>
        <Form.Control type="text" placeholder="Enter age"  onChange={handlechange} name='age'  required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Qualification</Form.Label>
        <Form.Control type="text" placeholder="Enter Qulification" onChange={handlechange} name='qualification' required/>
      </Form.Group>
<Button type='submit' style={{marginTop:"0px"}}>Add</Button>

    </Form>
    </div>
  )
}
