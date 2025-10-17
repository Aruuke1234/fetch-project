import React from 'react'
import{Link} from "react-router-dom"
import './Header.css'

function Header() {
  return (
    <div className='item'>
        <Link to="/" className='pip'>Home</Link> <br />
        <Link to="/about"className='pip'>About</Link> <br />
        <Link to="/admin" className='pip'>Admin</Link> <br />
          <Link to="/ozon" className='pip'>ozon</Link> <br />
    </div>
  )
}

export default Header
