// // import Student from './Student_details/Student'
// // import Studentgrid from './Student_details/Studentgrid'

// // export default function App() {
// //   let display ="grid";
// //   return (
// //     <div>
// //       {display==="grid"?<Studentgrid/>:<Student/>}
// //       </div>
// //   );
// // }
// // import {useState} from "react";
// // export default function App(){
// //   let[counter,setCounter]=useState(1);
// //   function handleClick(){
// //     setCounter(counter+1)
// //   }
// //   function handClick(){
// //     setCounter(counter-1)
// //   }
// //   return(
// //     <div>
// //       {counter}
// //       <button onClick={handleClick}>+</button>
// //       <button onClick={handClick}>-</button>
// //     </div>
// //   );
// // }
// // import { useState } from "react";
// // import Studentgrid from "./Student_details/Studentgrid";
// // import Student from "./Student_details/Student";
// // import data from "./data/Student_details.json";
// // export default function App(){
// //   const[view,setView] = useState('grid')
// //   return(
// //     <div>
// //       <button onClick ={()=>{setView("grid")}}>grid</button>
// //       <button onClick={()=>{setView("table")}}>table</button>
// //       {view==="grid" && <Studentgrid data = {data}/>}
// //       {view==="table" && <Student data ={data}/>}
// //     </div>
// //   )
// // }
// import Reg from './Student_details/Reg';

// export default function App(){
//   return(
//    <Reg/>
//   )
// }
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { createContext, useEffect, useState } from "react";

import Studentgrid from "./Student_details/Studentgrid";
import Student from "./Student_details/Student";

import Staffgrid from "./Staff_details/Staffgrid";
import Staff from "./Staff_details/Staff";

import Reg from './Student_details/Reg';

export const GlobalContext=createContext();

import "./App.css";

/* ---------- HOME PAGE ---------- */

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home-wrapper">

      <div className="home-box">

        <h1 className="college-title">
          Dr.N.G.P. Institute of Technology
        </h1>

        <p className="subtitle">
          College Management System
        </p>

        <div className="button-section">

          <button
            className="home-button"
            onClick={() => navigate("/student")}
          >
            Student
          </button>

          <button
            className="home-button"
            onClick={() => navigate("/staff")}
          >
            Staff
          </button>

        </div>

      </div>

    </div>
  );
}

/* ---------- STUDENT PAGE ---------- */

function StudentPage(){

  const navigate = useNavigate();

  const [view,setView] = useState("grid");
  const [data,setData] = useState([]);
  const [filteredData,setFilteredData] = useState([]);
  const [search,setSearch] = useState("");
  const[refresh,setRefersh]=useState(false);
  const fetchData=()=>
    fetch("http://localhost:8080/api/student")
      .then(res=>res.json())
      .then(data=>{
        setData(data);
        setFilteredData(data);
      })
      useEffect(()=>{
        fetchData()
      
  },[])
  if(refresh){
    fetchData();
    setRefersh(false);
  }

  const handleSearch=(e)=>{
    const value=e.target.value.toLowerCase();
    setSearch(value);

    setFilteredData(
      data.filter((val)=>
        val.name.toLowerCase().includes(value)
      )
    );
  };

  return(
    <GlobalContext.Provider value={{setRefersh,refresh}}>

    <div>

      <button onClick={()=>navigate("/")}>⬅ Back</button>

      <h2 style={{textAlign:"center"}}>Student Page</h2>

      <input
        type="text"
        placeholder="Search student"
        value={search}
        onChange={handleSearch}
      />

      <br/><br/>

      <button onClick={()=>setView("grid")}>Grid</button>
      <button onClick={()=>setView("table")}>Table</button>

      {view==="grid" && <Studentgrid data={filteredData}/>}
      {view==="table" && <Student data={filteredData}/>}

    </div>
    </GlobalContext.Provider>
  );
}


/* ---------- STAFF PAGE ---------- */

function StaffPage(){

  const navigate = useNavigate();

  const [view,setView] = useState("grid");
  const [data,setData] = useState([]);
  const [filteredData,setFilteredData] = useState([]);
  const [search,setSearch] = useState("");
  const[refresh,setRefersh]=useState(false);

  const fetchData=()=>
    fetch("http://localhost:8080/api/staff")
      .then(res=>res.json())
      .then(data=>{
        setData(data);
        setFilteredData(data);
      })
      useEffect(()=>{
        fetchData()
      
  },[])
  if(refresh){
    fetchData();
    setRefersh(false);
  }

  const handleSearch=(e)=>{

    const value=e.target.value.toLowerCase();
    setSearch(value);

    setFilteredData(
      data.filter((val)=>
        val.name.toLowerCase().includes(value)
      )
    );
  };

  return(
    <GlobalContext.Provider value={{setRefersh,refresh}}>

    <div>

      <button onClick={()=>navigate("/")}>⬅ Back</button>

      <h2 style={{textAlign:"center"}}>Staff Page</h2>

      {/* SEARCH BAR */}

      <input
        type="text"
        placeholder="Search staff"
        value={search}
        onChange={handleSearch}
      />

      <br/><br/>

      <button onClick={()=>setView("grid")}>Grid</button>
      <button onClick={()=>setView("table")}>Table</button>

      {view==="grid" && <Staffgrid data={filteredData}/>}
      {view==="table" && <Staff data={filteredData}/>}

    </div>
    </GlobalContext.Provider>
  );
}


/* ---------- APP ROUTER ---------- */

export default function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home/>} />

        <Route path="/student" element={<StudentPage/>} />

        <Route path="/staff" element={<StaffPage/>} />

      </Routes>

    </BrowserRouter>

  );
}


// import Home from './Routing/Home';
// import Contact from './Routing/Contact';
// import About from './Routing/About';
// import './App.css';
// import {BrowserRouter,Routes,Route} from "react-router-dom"
// export default function App() {
//   return (
//     <div>
//       <BrowserRouter>
//       <Routes>
//           <Route path  ="/" element={<Home/>}/>
//           <Route path  ="/contact" element={<Contact/>}/>
//           <Route path  ="/about" element={<About/>}/>
//       </Routes>
//       </BrowserRouter>

      
//     </div>
//   );
// }