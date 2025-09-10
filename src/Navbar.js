import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <div className='navbar-menu'>
      <div className='nav-menu'>
       <nav className='nav'>
        <Link className='nav-link' to='/'>Home</Link>
        <Link className='nav-link' to='/Checkout'>Checkout</Link>
        <Link className='nav-link' to='/Contact'>Contact</Link>
        <Link className='nav-link' to='/Product'>Product</Link>
       </nav>
      </div>
    </div>
  )
}

export default Navbar
