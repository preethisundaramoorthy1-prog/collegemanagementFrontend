import { Link, Routes, Route } from "react-router-dom";
import StudentPage from "./Student_details/StudentPage";
import StaffPage from "./Staff_details/StaffPage";
import "./Dashboard.css";

export default function Dashboard(){

  return(

    <div className="layout">

      {/* LEFT SIDEBAR */}

      <div className="sidebar">

        <h2>Dashboard</h2>

        <Link to="/student">Student</Link>
        <Link to="/staff">Staff</Link>

      </div>

      {/* RIGHT CONTENT */}

      <div className="content">

        <Routes>

          <Route path="/student" element={<StudentPage/>}/>
          <Route path="/staff" element={<StaffPage/>}/>

        </Routes>

      </div>

    </div>

  );
}