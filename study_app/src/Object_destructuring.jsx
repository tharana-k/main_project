import React from 'react'

export default function Object_destructuring() {
    let obj={name:"anu",age:20,place:"kannur"}
let{name,age,place}=obj;
console.log(name);
console.log(age);
console.log(place);
  return (
    <div>Object_destructuring</div>
  )
}



