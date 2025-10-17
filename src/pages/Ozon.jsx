import React, { useState, useEffect } from 'react'
import { Outlet, Link } from "react-router-dom"
import "./Ozon.css"

const API = "https://api.escuelajs.co/api/v1/categories"

function Ozon() {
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
      <div className='street'>
        {
          list.map((item) => (
            <Link to={`/ozon2/${item.id}`} key={item.id}>
              <div className='home' >
                {/* <h1>{item.name}</h1> */}
                <img src={item.image} alt="" />
                <h2>{item.name}</h2>
                <h4>{item.slug}</h4>
                <button>To Byu</button>

              </div>
            </Link>
          ))}

      </div>
    </div>
  )
}

export default Ozon


