import { useNavigate } from "react-router-dom";

export default function Home(){

 const navigate = useNavigate()

 return(
  <div style={{textAlign:"center",marginTop:"100px"}}>

    <h1>Management System</h1>

    <button onClick={()=>navigate("/student")}>
        Student
    </button>

    <button onClick={()=>navigate("/staff")}>
        Staff
    </button>

  </div>
 )
}