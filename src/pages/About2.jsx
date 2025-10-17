import React, {useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'

const API = "https://jsonplaceholder.typicode.com/users"
function About2() {
    const {id} = useParams()

    const [info, setInfo] = useState({})

    async function getUserinfo() {
        try {
            const res = await fetch(`${API}/${id}`)
            const data = await res.json()
            console.log(data);
            setInfo(data)
            
        } catch (error) {
            console.log(error);
            
        }
        
    }
    useEffect(()=> {
        getUserinfo()
    }, [])

  return (
    <div>

      About2{id}
      <p>{info.address?.city}</p>
      <h3>{info.phone}</h3>
      
    </div>
  )
}

export default About2
