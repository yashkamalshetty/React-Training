import {BrowserRouter, Routes, Route, Link, Navigate, NavLink} from "react-router-dom";
import Home from "./component/Home";
import Profile from "./nested/Profile";
import Navbar from "./component/Navbar";
import Error from "./component/Error";
import User from "./component/User";
import Dashboard from "./nested/Dashboard";
import Setting from "./nested/Setting";
import Product from "./nested/Product";
import "./App.css"


function App() {


  return (
    // <BrowserRouter>
    // <Routes>
    // {/* <Route path="/home" element={<Home />}/>
    // <Route path="/profile" element={<Profile />}/> */}
    // </Routes>
    // </BrowserRouter>

    <BrowserRouter>
      {/* <nav style={{margin:"20px"}}></nav> */}

      {/* <NavLink to="/" style={({isActive})=> ({
        marginRight: "15px",
        color: isActive ? 'green' : 'blue',
        fontWeight: isActive ? 'bold' : 'normal',
      })}>Home</NavLink>


      <NavLink to="/profile" style={({isActive})=> ({
        marginRight: "15px",
        color: isActive ? 'green' : 'blue',
        fontWeight: isActive ? 'bold' : 'normal',
      })}>Profile</NavLink> */}

      {/* <NavLink to="/" className={({isActive})=> isActive ? "active-link link" : "link"}>Home</NavLink>
      <NavLink to="/profile" className={({isActive})=> isActive ? "active-link link" : "link"}>Profile</NavLink> */}

      {/* <Navbar /> */}

      <Routes>
         <Route path="/" element={<Home />}/>
         {/* <Route path="/profile" element={<Profile />}/>
         <Route path="/*" element={<Error />}/>
         <Route path="/home" element={<Navigate to="/" />} />
         <Route path="/user/:username" element={<User />} />  */}

         <Route path="/product" element={<Product/>}/>
         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="profile" element={<Profile />} />
         <Route path="setting" element={<Setting />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
