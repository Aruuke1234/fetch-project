import React, {useState,useEffect} from 'react'
import { useParams } from 'react-router-dom'
// import Ozon2 from './Ozon2';
import "./Ozon.css"


const API = "https://api.escuelajs.co/api/v1/categories"
function Ozon2() {
    const {id} = useParams()
    console.log(id);
    

    const [info, setInfo] = useState({})

    async function getUserinfo() {
        try {
            const res = await fetch(`${API}/${id}`)
            const data = await res.json()
            setInfo(data)
            
        } catch (error) {
            console.log(error);
             
        }
        
    }
    useEffect(()=> {
        getUserinfo()
    }, [])
console.log(info);

  return (
    <div className='home'>

      {id}
          <img src={info.image} alt="" />
      <h2>{info.name}</h2>
      <h4>{info.slug}</h4> 
       <button>To Byu</button>

          <div>
            
          </div>
        
      
    </div>
  )
}

export default Ozon2
