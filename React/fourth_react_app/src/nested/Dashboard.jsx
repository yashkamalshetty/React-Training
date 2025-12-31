import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

function Dashboard() {
    return (
        <div>
            <h2>DashBoard :</h2>
            <nav>
                <NavLink to="profile" className={({isActive})=> isActive ? "active-link link": "link"}>Profile</NavLink>
                <NavLink to="setting" className={({isActive})=> isActive ? "active-link link": "link"}>Setting</NavLink>
            </nav>
            <hr></hr>
            <Outlet/>
        </div>
    )
}

export default Dashboard