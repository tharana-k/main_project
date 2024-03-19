import React, { useContext, useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom';
import { Newcontext } from './App';

export const Editpage = () => {
    const navigate1=useNavigate()
    const {user} = useParams();
    const [data,setdata] = useContext(Newcontext)
    const data1 = data[user];
    const [input,setinput] = useState({
        image:data1.image,
        name:data1.name,
        age:data1.age,
        qualification:data1.qualification
    })
    

    const handleimagechange=(e)=>{
        const file=URL.createObjectURL(e.target.files[0])
        setinput({...input,image:file})
     
     }
const handlechange =(e)=>{
    setinput({...input,[e.target.name]:e.target.value})
}

const handlesubmit =(e)=>{
   e.preventDefault();
   setinput(data[user]=input)
   navigate1("/")
}
  return (
    <div>
<Form onSubmit={handlesubmit}>
{input.image && (
        <div>
          <p>Selected Image:</p>
          <img className='img-fluid' src={input.image} alt="Selected" />
        </div>
      )}
      
<Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>image</Form.Label>
        <Form.Control type="file" accept='/image*'   onChange={handleimagechange} name='image'  required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>username</Form.Label>
        <Form.Control type="text" placeholder="Enter username" value={input.name}  onChange={handlechange} name='name'  required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Age</Form.Label>
        <Form.Control type="text" placeholder="Enter age" value={input.age}  onChange={handlechange} name='age'  required/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Label>Qualification</Form.Label>
        <Form.Control type="text" placeholder="Enter Qulification" value={input.qualification} onChange={handlechange} name='qualification' required/>
      </Form.Group>
<Button type='submit' style={{marginTop:"0px"}}>Add</Button>

    </Form>


    </div>
  )
}
