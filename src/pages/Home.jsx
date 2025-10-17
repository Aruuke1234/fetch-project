import React, { useState } from 'react'
import "./Home.css"

function Home() {
  const [count, setCount] = useState(0)
  // const [number, setnumber] = useState(["Alinur",
  //     "roza", "aimira"
  // ])
  const [status, setStatus] = useState([
    {
      id: 1,
      image: "https://avatars.mds.yandex.net/i?id=789952cf2f519211f7f46011a1308cf59e6dba51-12624979-images-thumbs&n=13",
      name: "Romand Tint",
      title: "Red Juicy lasting Tint for Bright lip ",
      prise: 12
    },
    { id: 2,
      image: "https://avatars.mds.yandex.net/i?id=43f9e82e54df40a031457be6ab88f1f68ac4ae41-4263155-images-thumbs&n=13",
      name: "Flower Knows Mirror",
      title: "Swan Ballet Serries from Flower knows",
      prise: 23
    },
    {
      id:3,
      image: "https://avatars.mds.yandex.net/i?id=18765759f2751b0e4673f117b8206be123ca32a7-11476564-images-thumbs&n=13",
      name: "The Saem Mascara",
      title: "Perfect Volume Mascara for eyelishes",
      prise: 17
     },
    {
      id:4,
      image: "https://avatars.mds.yandex.net/i?id=39d5bc15df217e681669f8775f34b38ba6196bce-12749736-images-thumbs&n=13",
      name: "Romand Lipstick",
      title: "Romand Spring Zero matte Lipstick",
      prise: 14
    },
    {
      id:5,
      image: "https://avatars.mds.yandex.net/i?id=7df3ae6717aae4199595e56037083e4e7ee754119e169c02-5646636-images-thumbs&n=13",
      name: "Romand Palette",
      title: "Spring Color Palettte for Soft makeup",
      prise: 67
    },
    {
      id:6,
      image: "https://avatars.mds.yandex.net/i?id=f2221bb46366b2dd90250484861a3ba45a5975d9-10105725-images-thumbs&n=13",
      name: "Miss Dior Perfume",
      title: "Miss Dior Blooming Perfume Pink",
      prise: 9
    },

    {
      id:7,
      image: "https://avatars.mds.yandex.net/i?id=0c3b64bcfce47b5e63eb37414c5183c873c12c6f-12500647-images-thumbs&n=13",
      name: "Romand Lip Balm",
      title: "Glasting Melting Brown color Balm",
      prise: 9
    },
    {
      id:8,
      image: "https://avatars.mds.yandex.net/i?id=868639a4f7c334808a992f555314d35163d73ab8-5235444-images-thumbs&n=13",
      name: "Cute Lady perfume",
      title: "Floral fragrance for pretty Ladies",
      prise: 37
    },
    {
      id:9,
      image: "https://avatars.mds.yandex.net/i?id=68a7ccdd98af478d344b02dc8b321b43f7a88315-5655706-images-thumbs&n=13",
      name: "Romand BB Cushion",
      title: "Clear Cover Cushion level SPF50++",
      prise: 18
    },
    {
      id:10,
      image: "https://avatars.mds.yandex.net/i?id=248bc0ca0b11ce9852fd66db10fc45f3a0bf0cc9-4599981-images-thumbs&n=13",
      name: "Spring Palette",
      title: "Light for Everyday Makeup eyes",
      prise: 27
    },
    {
      id: 11,
     image:"https://avatars.mds.yandex.net/i?id=232856bc9be9d0e50b1c5478457bac00cfce0216-16559529-images-thumbs&n=13",
     name: "Miss Dior LipBalm",
     title: "Miss Dior Addict Lip Glow Pink",
     prise: 24
    },
    {
      id:12,
      image: "https://avatars.mds.yandex.net/i?id=96945fc0cfc1a0435ece3cb4b0cc16df7aa54e98-9265564-images-thumbs&n=13",
      name: "Pink Cream Blush",
      title: "Little angel cream Flower Knows",
      prise: 19
    },
     {
      id:13,
      image: "https://avatars.mds.yandex.net/i?id=eec40893213e39081efc9e8cfdc397d0ccfce125-10137108-images-thumbs&n=13",
      name: "Korean Foundation",
      title: "Perfect and Light tone for asian skin ",
      prise: 37
     },
    {
      id:14,
      image: "https://avatars.mds.yandex.net/i?id=aab6641c0af8c8ac4781c4dc34f12d31ee350c9c-5356399-images-thumbs&n=13",
      name: "Sakura Shower Gel",
      title: "For Clear and Fragnance Body",
      prise: 24
     },
    {
      id:15,
      image: "https://avatars.mds.yandex.net/i?id=5a4eaea2508778edc811deb9c787ee7ea5d5cdfb-9122788-images-thumbs&ref=rim&n=33&w=400&h=400",
      name: "Make-Up Pink Bag",
      title: "Cute makeup bag cosmetiks for you",
      prise: 22
     },
     {
      id:16,
       image: "https://avatars.mds.yandex.net/i?id=7ca3fde51df1fc1e08da1e83ab5d1e2f01e17058-8316909-images-thumbs&ref=rim&n=33&w=400&h=400",
       name: "Pink Shadow Palette",
       title: "Florette Palette Pink Color for eyes ",
       prise: 44

     },
     {
      id:17,
       image: "https://avatars.mds.yandex.net/i?id=d3305cf34d63a831f4a0cb3b623c898cb71d47ab-16415947-images-thumbs&n=13",
       name: "Red Lip Tint",
       title: "Glastint Dark Red Water lip Tint",
       prise: 16
     },
     {
      id:18,
       image: "https://avatars.mds.yandex.net/i?id=0f38e66cb374786cda665847c36d6a8466cf69b2-5216221-images-thumbs&n=13",
       name: " Pink Point Cream",
       title: "Soft Hand Cream For dry skin",
       prise: 16
     }


  ])

  return (
    <div>
     <div className='home'> <h1> Home</h1></div>
      {/* <h3>{count}</h3>
      <button onClick={() => setCount(count + 1)}>Pipa</button>
      <button onClick={() => setCount(count - 1)}>boba</button> */}
      <div className='bag'>

      {
        status.map((item, index) => (
          
          <div className='box' key={index}>
            <img src={item.image} alt="" />
            <h3>{item.name} </h3>
            <p>{item.title} </p>
            <h4>{item.prise}$</h4>
            <button>To order</button>
          </div>
        ))
      }

      </div>


    </div>
  )
}

export default Home
