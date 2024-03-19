import React from 'react'

import { Link } from 'react-router-dom';

import './Create.css'
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser } from './UserReducer';


function Home() {
const users = useSelector((state)=>state.users);
const dispatch = useDispatch();

const handledelete=(id)=>{
dispatch(deleteUser({id:id}))
}
  return (
    <div>
        <div className='container'>
            <h2>Profiles</h2>
            <Link to="/create" className='btn btn-success my-3'>Create +</Link>
            <table className='table'>
                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Place</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((demo,index)=>
 <tr key={index}>
 <td>{demo.id}</td>
 <td>{demo.name}</td>
 <td>{demo.age}</td>
 <td>{demo.place}</td>
 <td><Link to={`/edit/${demo.id}`} className='btn btn-sm btn-primary'>Edit</Link>
 <Link onClick={()=>handledelete(demo.id)}  className='btn btn-sm btn-danger' >Delete</Link></td>
 
</tr>
                    )}
                       
                   

                </tbody>
            </table>

        </div>
    </div>
  )
}

export default Home