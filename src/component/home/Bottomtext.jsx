import React from 'react'
import { Link } from 'react-router-dom'

const Bottomtext = () => {
  return (
    <div className='font-[font2] flex justify-center items-center lg:gap-10 gap-6 lg:pb-0 pb-[2vh]'>
     <Link to='/project' className='text-[6vw]  text-[3vw] uppercase lg:border-4 border-2 border-white lg:px-4 px-2 lg:pt-2 pt-1 rounded-full leading-[6vw] pb-0 hover:border-[#D3FD50] hover:text-[#D3FD50]'>project</Link>
     <Link to='/agence' className='text-[6vw] uppercase lg:border-4 border-2 border-white lg:px-4 px-2  lg:pt-2 pt-1 rounded-full leading-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50]'>agence</Link>
    </div>
  )
}

export default Bottomtext
