import React, { useContext } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom';
import { Newcontext } from './App';
export const Deletepage = () => {
    const navigate2 = useNavigate();
    const {user} = useParams();
    const [data,setstudata] = useContext(Newcontext)
    const handledelete = ()=>{
const Delete = data.filter((_,i)=>i!=user)
setstudata(Delete);
navigate2('/')
    }
  return (
    <div>
        <h1>Are you sure you want to delete</h1>
        <Button onClick={()=>navigate2(-1)}>cancel</Button>
        <Button onClick={handledelete}>Delete</Button>
        </div>
  )
}
