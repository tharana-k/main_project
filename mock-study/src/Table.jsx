import React from 'react'
import { useContext } from 'react'

import { Newcontext } from './App'
import { Link } from 'react-router-dom'

export const Table = () => {
const[data,studdata]=useContext(Newcontext);
console.log(data)
  return (
    <div>
<table>
<tr>
<th>image</th>
<th>name</th>
<th>age</th>
<th>qualification</th>
</tr>
{ data.map((demo,ind)=>
<tr>
<td><img src={demo.image} width="40" height="40"/></td>
<td>{demo.name}</td>
<td>{demo.age}</td>
<td>{demo.qualification}</td>
<td><Link to={`/Viewpage/${ind}`}>view</Link></td>
<td><Link to={`/Editpage/${ind}`}>Edit</Link></td>
<td><Link to={`/Deletepage/${ind}`}>Delete</Link></td>
</tr>

)}
<tr>
<td><Link to={`/createpage`}>Create</Link></td>
</tr>
</table>


    </div>
  )
}
