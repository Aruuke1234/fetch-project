import React, { useState, useEffect } from 'react'
import { Outlet,Link } from "react-router-dom"
import "./Admin.css"

const API = "https://api.escuelajs.co/api/v1/products"

function Admin() {
  const [timer, setTimer] = useState(1)
  const [list, setList] = useState([])

  async function getUser() {
    try {
      const res = await fetch(API)
      const data = await res.json()
      console.log(data)
      setList(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [timer])

  return (
    <div>
      Pipa about
      <Outlet />

      <h1>{timer}</h1>
      <button onClick={() => setTimer(timer + 1)}>Click</button>

      <div className='penbag'>
      {
      list.map((item) => (
        <div className='pen' key={item.id}>
          <Link to={`/lalafo/${item.id}`}>
          <h3>{item.title}</h3>
          </Link>
          
          <img src={item.images} alt="" />
         <p>{item.description}</p>
          <h4>{item.prise}</h4>
          <button>To Byu</button>
          
        </div>
      ))}

      </div>
    </div>
  )
}

export default Admin

