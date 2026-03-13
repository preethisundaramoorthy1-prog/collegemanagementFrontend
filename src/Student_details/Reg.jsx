import { useState } from "react";
import "./Reg.css";

export default function Reg(){

    const [name,setName] = useState("");
    const [course,setCourse] = useState("");
    const [rollno,setRollno] = useState("");
    const [regno,setRegno] = useState("");
    const [duration,setDuration] = useState("");

    const handleNameChange = (e)=>{
        if(e.target.value.length < 10){
            setName(e.target.value);
        }
    }

    function handleFormSubmit(e){
        e.preventDefault();

        let obj = {
            "name" : name,
            "regno" : regno,
            "duration" : duration,
            "course" : course,
            "rollno" : rollno
        }
        fetch("http://localhost:8080/api/student",{
            method:"POST",
            headers:{
                'Content-Type':"application/json"
            },
            body:JSON.stringify(obj)
        })

        console.log(obj);
    }

    return(
        <div className="formContainer">
        <form onSubmit={handleFormSubmit} className="formCard">

            <h2>Student Registration</h2>

            <input
                type="text"
                placeholder="First Name"
                onChange={handleNameChange}
                value={name}
            />

            <input
                type="text"
                placeholder="Course"
                onChange={(e)=>setCourse(e.target.value)}
                value={course}
            />

            <input
                type="text"
                placeholder="Roll No"
                onChange={(e)=>setRollno(e.target.value)}
                value={rollno}
            />

            <input
                type="text"
                placeholder="Reg No"
                onChange={(e)=>setRegno(e.target.value)}
                value={regno}
            />

            <input
                type="text"
                placeholder="Duration"
                onChange={(e)=>setDuration(e.target.value)}
                value={duration}
            />

            <button type="submit">Submit</button>

        </form>
        </div>
    )
}