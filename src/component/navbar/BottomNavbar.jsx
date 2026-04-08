import React from 'react'

const BottomNavbar = () => {
  return (
    <div>
       <div className="section-2 h-full lg:mt-[10vh] mt-[21.5vh] w-full bg-black">
       <div className="flex">
        <div className="pt-4 pl-2 ">
         <h2 className="text-[5vw] font-semibold uppercase lg:border-4 border-2 border-white lg:px-4 px-2  rounded-full leading-[5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] inline-block text-white cursor-pointer">fb</h2>
       </div>
        <div className="pt-4 pl-2">
         <h2 className="text-[5vw] font-semibold uppercase lg:border-4 border-2 border-white lg:px-4 px-2  rounded-full leading-[5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] inline-block text-white cursor-pointer">gi</h2>
       </div>
        <div className="pt-4 pl-2">
         <h2 className="text-[5vw] font-semibold uppercase lg:border-4 border-2 border-white lg:px-4 px-2  rounded-full leading-[5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] inline-block text-white cursor-pointer">in</h2>
       </div>
        <div className="pt-4 pl-2">
         <h2 className="text-[5vw] font-semibold uppercase lg:border-4 border-2 border-white lg:px-4 px-2  rounded-full leading-[5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] inline-block text-white cursor-pointer">be</h2>
       </div>
        <div className="pt-4 lg:pl-[36vw] pl-[18vw] ">
         <h2 className="text-[5vw] font-semibold uppercase lg:border-4 border-2 border-white lg:px-4 px-2  rounded-full leading-[5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] inline-block text-white cursor-pointer">contact</h2>
       </div>
       </div>
       <div className="text-white pt-[10.5vw] justify-center lg:flex uppercase  gap-20 lg:pl-0 pl-2">
        <h3 className="cursor-pointer font-semibold hover:text-[#D3FD50] ">privacy policy</h3>
         <h3 className="cursor-pointer font-semibold hover:text-[#D3FD50]">privacy notice</h3>
          <h3 className="cursor-pointer font-semibold hover:text-[#D3FD50]">ethics report</h3>
           <h3 className="cursor-pointer font-semibold hover:text-[#D3FD50]">constent options</h3>
       </div>
      </div>
    </div>
  )
}

export default BottomNavbar
