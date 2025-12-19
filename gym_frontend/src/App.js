
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./user/Home";
import About from "./user/About";
// import Features from "./user/Features";
import Classes from "./user/Classes";
import Blog from "./user/Blog";
import Single from "./user/Single";
import Contact from "./user/Contact";
import Login from "./user/Login";
import Dasboard from './admin/Dasboard';
import Feature from './user/Feature';
import Signup  from './user/Signup';
import Fess from './user/Fess';
import Add_benefit from './admin/Add_benefit';
import Add_trainer from './admin/Add_trainer';
import Add_testimonial from './admin/Add_testimonial';
import Add_blog from './admin/Add_blog';
import Add_members from './admin/Add_members';
import Show_benefit from './admin/Show_benefit';
import Show_trainer from './admin/Show_trainer';
import Show_testimonial from './admin/Show_testimonial';
import Show_blog from './admin/Show_blog';
import Show_members from './admin/Show_members';
import Update_benefit from './admin/Update_benefit';
import Update_trainer from './admin/Update_trainer';
import Update_testimonial from './admin/Update_testimonial';
import Update_blog from './admin/Update_blog';
// import Update_members from './admin/Update_members';
import Show_contact from './admin/Show_contact';
import Show_classes from './admin/Show_classes';


function App() {
  return (
   <>
    <BrowserRouter>
      <Routes>
        {/* Define routes */}
       
         <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dasboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={< Feature/>} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/single" element={<Single />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
         <Route path="/signup" element={<Signup />} />
          <Route path="/fess" element={<Fess />} />
           <Route path="/add_benefit" element={<Add_benefit />} />
            <Route path="/add_trainer" element={<Add_trainer />} />
             <Route path="/add_testimonial" element={<Add_testimonial />} />
            <Route path="/add_blog" element={<Add_blog />} />
            <Route path="/add_members" element={<Add_members />} />
            <Route path="/show_benefit" element={<Show_benefit />} />
            <Route path="/show_trainer" element={<Show_trainer />} />
            <Route path="/show_testimonial" element={<Show_testimonial />} />
            <Route path="/show_blog" element={<Show_blog />} />
             <Route path="/show_timetable" element={<Show_classes />} />
            <Route path="/show_members" element={<Show_members />} />
            <Route path="/show_contact" element={<Show_contact />} />
            <Route path="/updatebenefit/:id" element={<Update_benefit />} />
            <Route path="/updatetrainer/:id" element={<Update_trainer />} />
            <Route path="/updatetestimonial/:id" element={<Update_testimonial />} />
            <Route path="/updateblog/:id" element={<Update_blog />} />
            {/* <Route path="/updatemembers/:id" element={<Update_members />} /> */}




     
      </Routes>
    </BrowserRouter>
   
   </>
  );
}

export default App;
