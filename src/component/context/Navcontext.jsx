
import React, { createContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export const NavbarContext = createContext()
export const colorContext = createContext()

const NavContext = ({children}) => {



const [navOpen , setNavOpen] = useState(false)
const [color , setColor] = useState('white')

const locate = useLocation().pathname

console.log(locate);


 useEffect(function(){
        if(locate == '/project' || locate == '/agence'){
            setColor('black')
        }else{
            setColor('white')
        }
    },[locate])


    
  return (
    <div>
      <NavbarContext.Provider value={[navOpen , setNavOpen]}>
        <colorContext.Provider value={[color, setColor]}>
        {children}
        </colorContext.Provider>
      </NavbarContext.Provider>
    </div>
  )
}

export default NavContext
