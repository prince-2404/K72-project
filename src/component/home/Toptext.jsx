import React from 'react'
import Vedio from './Vedio'

const Toptext = () => {
  return (
    <div className='h-full w-full text-center font-[font-2] uppercase mt-[50vh] lg:mt-0'>
        <div className='lg:text-[8vw]  text-[10vw] lg:leading-[7vw] leading-10 justify-center flex items-center'>
          The spark
          </div>
        <div className='lg:text-[8vw] text-[10vw] lg:leading-[7vw] leading-10 justify-center flex items-center'>
          that 
          <div className='h-[7vw] text-[10vw] rounded-full overflow-hidden w-[15vw]'>
            <Vedio/>
            </div>
            generates
            </div>
        <div className='lg:text-[8vw] text-[10vw] lg:leading-[7vw] leading-10 justify-center flex items-center'>
          creativity
          </div>
    </div>
  )
}

export default Toptext
