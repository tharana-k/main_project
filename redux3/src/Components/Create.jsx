import React, { useState } from 'react'
import './Create.css'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { adduser } from './UserReducer';


function Create() {
  const [name, setname] = useState('');
  const [age, setage] = useState('');
  const [place, setplace] = useState('');

const users=useSelector((state)=>state.users)
const navigate1 =useNavigate();
const dispatch = useDispatch();

const handlesubmit = (event)=>{
event.preventDefault();
dispatch(adduser({id: users[users.length-1].id+1,name,age,place}))
navigate1('/')
}

  return (
    <div>

        <div className='parent'>
            <h2 className='titlr'>Add New Profile</h2>
            <br />
        <form onSubmit={handlesubmit}>
  <div class="row">
    <div class="col">
      <input type="text" class="form-control" placeholder="Name" name='name'  onChange={(e)=>setname(e.target.value)}/>
    </div>
    <div class="col">
      <input type="number" class="form-control" placeholder="Age" name='age' onChange={(e)=>setage(e.target.value)}/>
    </div>
  </div>
  <br />
  <div class="row">
  <div class="col">
      <input type="text" class="form-control" placeholder="Place" name='place' onChange={(e)=>setplace(e.target.value)}/>
    </div>
  </div><br />
  <button className='btn btn-info'>Submit</button>
</form>

</div>
    </div>
  )
}

export default Create