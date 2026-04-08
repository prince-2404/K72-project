import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";
import BottomNavbar from "../component/navbar/BottomNavbar";

const Agence = () => {
  const imgDivRef = useRef(null);
  const imgRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  const imgArray=[
    'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
    'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
    'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
    'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
    'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
    'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
    'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
    'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6'

  ]

  useGSAP(function () {
    gsap.to(imgDivRef.current,
       {
      scrollTrigger: {
        trigger: imgDivRef.current,
        markers: false,
        start: "top 24.1%",
        end: "top -150%",
        pin: true,
        scrub:true,
       
       

        onUpdate:(elm)=>{
            const imgIndex = Math.floor(elm.progress * (imgArray.length - 1));
          
           imgRef.current.src = imgArray[imgIndex]
          }
      },
    });
  });
  return (
    <div className="bg-white text-black h-full w-full">
      <div className="section-1">
        <div
          ref={imgDivRef}
          className="absolute h-[20vw] w-[15vw] left-[29vw] top-[12vw] rounded-3xl overflow-hidden "
        >
          <img
            ref={imgRef}
            className="h-full w-full object-cover"
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt="img"
          />
        </div>
        <div className="font-[font-2] relative">
          <div className="text-[20vw] uppercase text-center leading-[16vw] pt-[27vw]">
            Creative Spirit
          </div>
          <div className="pl-[50vw] uppercase text-[3vw] font-bold">
            
            Our curiosity helps us be creative. We stay humble and don’t let big
            egos get in the way—no one is above the team. A brand is like a
            living thing. It has values, personality, and a story. If we forget
            this, we might get good results for a short time, but the brand will
            suffer later. That’s why we focus on giving the right perspective to
            build strong and influential brands.
          </div>
        </div>
      </div>
     <div>
      <BottomNavbar/>
     </div>
    </div>
  );
};

export default Agence;
