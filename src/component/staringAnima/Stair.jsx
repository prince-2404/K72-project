import React, { Children } from 'react'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Timeline } from 'gsap/gsap-core.js'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stair = (props) => {

    const currentPath = useLocation().pathname

    // console.log(currentPath)
    
    const stairParentRef = useRef(null)
    const pageRef = useRef(null)
     useGSAP(function(){
     const tl = gsap.timeline()
      tl.to(stairParentRef.current,{
      display:'flex'

    })
    tl.from('.stair' ,{
      height:0,
      stagger:{
        amount:-0.05,
      }
    })
    tl.to('.stair',{
      y:'100%',
      stagger:{
        amount:-0.05
      }
    })
    tl.to(stairParentRef.current,{
      display:'none'

    })
     tl.to('.stair',{
      y:'0%',
      
    })

    gsap.from(pageRef.current,{
       opacity:0,
       delay:1
    })
    },[currentPath])
    


  return (
    <div>
       <div ref={stairParentRef} className='h-full w-full z-20 top-0 fixed'>
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-black'></div>
      <div className='stair h-full w-1/5 bg-black'></div>
    </div>
    <div ref={pageRef}>
        {props.children}
    </div>
    </div>
  )
}

export default Stair


