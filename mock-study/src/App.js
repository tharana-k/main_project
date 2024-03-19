
import './App.css';
import { createContext, useState } from 'react'
import Data from './Data';
import { Table } from './Table';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Viewpage } from './Viewpage';
import { Editpage } from './Editpage';
import { Deletepage } from './Deletepage';
import { Createpage } from './Createpage';


const Newcontext = createContext();
function App() {

const[data,setdata]=useState(Data);

  return (
<Newcontext.Provider value={[data,setdata]}>

    <div className="App">  
<BrowserRouter>
<Routes>
<Route path='/' element={<Table/>}/>
<Route path='/Viewpage/:user' element={<Viewpage/>}/>
<Route path='/Editpage/:user' element={<Editpage/>}/>
<Route path='/Deletepage/:user' element={<Deletepage/>}/>
<Route path='/Createpage' element={<Createpage/>}/>
</Routes>


</BrowserRouter>
    </div>
      
</Newcontext.Provider>
  );
}

export default App;
export   {Newcontext}