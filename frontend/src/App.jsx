import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import UserHome from "./pages/UserHome";
import FontADoctor from "./pages/FindADoctor";
import Admin from "./pages/Admin";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import Appointment from "./pages/Appointment"



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserHome />} />
        {/* <Route path="/add-complaint" element={<AddComplaintForm />} />
        <Route path="/create-new-user" element={<CreateNewUser />} />
        <Route path="/user-home" element={<UserHome />} />
        <Route path="/footer" element={<Footer />} />
        
        
         */}
         <Route path="/Admin" element={<Admin />} />
         <Route path="/FindADoctor" element={<FontADoctor />} />
         <Route path="/doctors/:hid" element={<Doctors />} />
         <Route path="/Login" element={<Login />} />
         <Route path="/appointment/:hid/:did" element={<Appointment />} />
        
      </Routes>
    </Router>
  );
}
