import React, {useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'

const API = "https://api.escuelajs.co/api/v1/products"
function Lalafo() {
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
    <div className='box'>

      {id}
      <p>{info.title}</p>
      <h3>{info.price}</h3>
      <p>{info.description}</p>
       {
        info.images && info?.images.map((item, index) => (
          
          <div key={index}>
            <img src={item} alt="" />
            
          </div>
        ))
      }
      
    </div>
  )
}

export default Lalafo
