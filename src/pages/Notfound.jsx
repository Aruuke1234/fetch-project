import React, { useState } from 'react'

function Notfound() {
  const [tuz, tuzStatus] = useState([{
    image: "https://avatars.mds.yandex.net/i?id=07f16a99148ac4c1faf6039faf78e47a11f12cd7-12762283-images-thumbs&n=13"
  }])

  return (
    <div>
      {tuz.map((item, index) => (
        <div key={index}>
          <img src={item.image} alt="img" />
        </div>
      ))}
      <div className='not'><h1>Not Found</h1></div>
    </div>
    
  )
}

export default Notfound
