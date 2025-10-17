
import React, { useState, useEffect } from 'react'
import { Outlet,Link } from "react-router-dom"

const API = "https://jsonplaceholder.typicode.com/users"

function About() {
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

      {
      list.map((item) => (
        <div key={item.id}>
          <Link to={`/about2/${item.id}`}>
          <h1>{item.name}</h1>
          </Link>
         
          
          <h4>{item.email}</h4>
          
        </div>
      ))}
    </div>
  )
}

export default About
