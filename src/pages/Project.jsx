import React from "react";
import ProjectCard from "../component/project/projectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BottomNavbar from "../component/navbar/BottomNavbar";

const project = [
 {
   img1:'https://k72.ca/images/caseStudies/SHELTON/thumbnailimage_shelton.jpg?w=1280&h=960&s=63d0eaa180cbc02d3ada285ad9ef1479',
   img2:'https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1200x1920.jpg?w=1200&h=1920&s=b18d369df1e2ac454455ceb3ebb67edc'
 },
 {
   img1:'https://k72.ca/images/caseStudies/COUP_FUMANT/CF_thumbnail.jpg?w=1280&h=960&s=c119303a20520c4188aa3f592038fd4c',
   img2:'https://k72.ca/images/caseStudies/Opto/thumbnailimage_opto.jpg?w=1280&h=960&s=938f0bfb3de1ff2a2846b884eec2d757'
 },
  {
   img1:'https://k72.ca/images/caseStudies/PME-MTL/PME-MTL_Thumbnail.jpg?w=1280&h=960&s=49e3b251d0a28f1f8d40fd59517fc000',
   img2:'https://k72.ca/images/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail.jpg?w=1280&h=960&s=5c944bb014f8643227ad7bb117fccc14'
 },
  {
   img1:'https://k72.ca/images/caseStudies/OSM/thumbnail_OSM_1280.jpg?w=1280&h=960&s=968b0d5b6e3ac3b7ab84c1706efd4377',
   img2:'https://k72.ca/images/caseStudies/FRUITE/Fruite_thumbnail_bbq.jpg?w=1280&h=960&s=953c1f702bec28d66d07e95bc1261821'
 }
]



const Project = () => {

  gsap.registerPlugin(ScrollTrigger)


useGSAP(function(){
  gsap.from('.hero',{
    height:'120px',
    stagger:{
      amount:1
    },
    scrollTrigger:{
      trigger:'.lol',
      markers:false,
      start:'top 60%',
      end:'top -120%',
      scrub:true
    }
  })
})


  return (
   <div>
     <div className="p-2"> 
      <div className="pt-[38vh] ">
        <h2 className="font-[font2] uppercase text-[15vw]">project</h2>
      </div>
      <div className="lol -mt-[5vw]">
    {project.map(function(elm,idx){
      return <div key={idx} className="hero h-[30vw] w-full mb-[1vw] gap-2 flex "> 
      <ProjectCard img1={elm.img1} img2={elm.img2}/>
      </div>
    })}
    </div>
    </div>
    <BottomNavbar/>
   </div>
  );
};

export default Project;
