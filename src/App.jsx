
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './components/Card';

function App() {
  const [userData, setUserData] = useState([])
  const [page, setPage]= useState(1)


   const getData = async ()=>{
    const {data}=await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`);
    setUserData(data)


  }

  const pageUp = ()=>{
    if(page<35){
       setPage(page+1)
    }
    setUserData([])
  }
  const pageDown = ()=>{
   if(page>1){
    setPage(page-1)
   }
  setUserData([])
  }

  useEffect(()=>{
    getData()
  },[page])

  let printUserData = <h1>No data Available</h1>;

  if(userData.length>0){
    printUserData = userData.map((elem, idx)=>{
      return <div key={idx} >
        <Card elem={elem}/>
      </div>

    })
  }
  return (

     
    <div className='bg-black text-white h-screen p-4 overflow-auto'>
       <h1 className='text-5xl mb-3 text-center font-bold text-red-400'>Pinterest</h1>

      <div className='flex flex-wrap gap-3  justify-center '>
        {printUserData}
      </div>

      <div className='flex justify-center items-center p-4 gap-3'>

        <button style={{opacity: page ===1 ? 0.5:1}} className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95' onClick={pageDown}>Prev</button>
        <button>page {page}</button>
        <button className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95' onClick={pageUp}>Next</button>
      </div>


    </div>
  )
}

export default App