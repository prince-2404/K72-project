import React from 'react'
import firstVedio from '../firstVedio/vedio.mp4'



const Vedio = () => {
  return (
    <div className='h-full w-full'>
      <video className="h-full w-full object-cover" autoPlay muted loop> <source src={firstVedio} /></video>
    </div>
  )
}



export default Vedio
