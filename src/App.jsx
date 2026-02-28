import axios from 'axios'
import { useEffect, useState } from 'react'
const App = () => {

  const [user, setuser] = useState([])
  const [index, setindex] = useState(0)

    const getData=async ()=>{
      const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
      setuser(response.data)
    }
  useEffect(()=>{
      getData()
  },[index])

  let printUserData='Loading.....'
    if(user.length>0){
        printUserData=user.map((elem,idx)=>{
            return <a href={elem.url}>
               <div key={idx}>
                 <h1 className='text-white  font-bold m-3'>{elem.author}</h1>
                 <img className='h-50 w-54 object-cover rounded-2xl mx-4' src={elem.download_url} />
               </div>
              </a>
          })
    }

  return (
    <div className='bg-blue-950 h-screen flex flex-col w-full '>
      <div className='flex-1 overflow-auto flex flex-wrap gap-3 text-2xl justify-center items-center text-white'>
        {printUserData}
      </div>
      <div className='flex gap-5 justify-center items-center mb-4'>
        <button className='bg-amber-400 p-1.5 rounded active:scale-90 cursor-pointer text-white'
        onClick={()=>{
          if(index>1)
           setindex(index-1)
          setuser([])
        }}
        >
          pre
        </button>

        <p className='font-bold text-amber-50'>Page {index}</p>

        <button className='bg-amber-400 p-1.5 rounded active:scale-90 cursor-pointer text-white'
        onClick={()=>{
          setindex(index+1)
          setuser([])
        }}
        >
          next
        </button>
      </div>
    </div>
  )
}

export default App