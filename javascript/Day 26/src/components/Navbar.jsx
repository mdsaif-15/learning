import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav>
            <div className='logo'>Navbar UI</div>
            <div className='nav-link'>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/course">All Courses</Link>
            </div>
            <button className='login-button'>
                login
            </button>
        </nav>
    )
}

export default Navbar;