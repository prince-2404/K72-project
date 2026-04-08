import React from 'react'
import Vedio from '../component/home/Vedio'
import Toptext from '../component/home/Toptext'
import Bottomtext from '../component/home/Bottomtext'

const Home = () => {
  return (
 <div className='h-screen w-screen'>
   <div className='h-screen w-screen fixed'>
     <Vedio/>
   </div>
   <div className='h-screen relative text-white flex flex-col justify-between'>
    <Toptext/>
    <div className='mt-auto'><Bottomtext/></div>
   
   </div>
 </div>
  )
}

export default Home
