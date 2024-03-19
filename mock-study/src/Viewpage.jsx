import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { Newcontext } from './App';

export const Viewpage = () => {
    const {user} = useParams();
    const [data,studdata] = useContext(Newcontext)
    const data1 = data[user];
  return (
    <div>
        <img src={data1.image} width="40" height="40"/>
<h1>{data1.name}</h1>
<h1>{data1.age}</h1>
<h1>{data1.qualification}</h1>
    </div>
  )
}
