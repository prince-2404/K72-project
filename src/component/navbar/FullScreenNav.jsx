import React, { useContext, useRef, useState , useEffect } from "react";
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { NavbarContext } from "../context/navContext";
import { Link } from "react-router-dom";




const FullScreenNav = () => {
   const fullNavLinksRef = useRef(null)
    const fullScreenRef = useRef(null)

    const [color , setColor] = useState('white')

    const [navOpen , setNavOpen] = useContext(NavbarContext)

    console.log(navOpen);

  useEffect(() => {
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "auto";
  };
}, []);
    
   


    function gsapAnimation() {
        const tl = gsap.timeline()
        tl.to('.fullscreennav', {
            display: 'hidden'
        })
        tl.to('.stairing', {
            delay: 0.2,
            height: '100%',
            stagger: {
                amount: -0.5
            }
        })
        tl.to('.Link', {
            opacity: 1,
            rotateX: 0,
            stagger: {
                amount: 0.5
            }
        })
        tl.to('.navlink', {
            opacity: 1
        })
    }
    function gsapAnimationReverse() {
        const tl = gsap.timeline()
        tl.to('.Link', {
            opacity: 0,
            rotateX: 90,
            stagger: {
                amount: 0.5
            }
        })
        tl.to('.stairing', {
            height: 0,
            stagger: {
                amount: 0.5
            }
        })
        tl.to('.navlink', {
            opacity: 0,
        })
        tl.to('.fullscreennav', {
            display: 'none',
        })
       
    }


    useGSAP(function () {
        if (navOpen) {

            gsapAnimation()
        } else {

            gsapAnimationReverse()

        }
    },[navOpen])
  return (
    <div className="fixed inset-0 z-[999] bg-black overflow-hidden">

    
       <div className='h-full w-full fixed bg-black z-0'>
                <div className='h-full w-full flex'>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                    <div className='stairing h-full w-1/5 bg-black'></div>
                </div>
            </div>
             <div>
       <div ref={fullScreenRef} className="fullscreennav relative z-50 bg-black flex w-full justify-between items-start p-2  h-full text-white">
     <div className="p-2">   <svg
          className="text-white"
          xmlns="http://www.w3.org/2000/svg"
          width="104"
          height={44}
          viewBox="0 0 103 44"
        ><path
            fill='currentColor'
            fillRule="evenodd"
            d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
          ></path>
        </svg></div>
        <div onClick={()=>{
          setNavOpen(false)
        }} className=" relative w-20 h-20 flex justify-center items-center">
          <div className="h-full w-full absolute font-semibold mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  fill="currentColor"><path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"></path></svg>
          </div>
        </div>
      </div>

      <div  ref={fullNavLinksRef} className="overflow-hidden relative h-full w-full font-[font2] z-50">
      
        <Link to={'/project'} onClick={()=>{setNavOpen(false)}}><div className="Link origin-top relative border-t-2 w-full text-white  border-white  lg:h-[18vh] h-[9vh] bg-black justify-center overflow-hidden z-0 lg:mt-[0vw] mt-[35vw] lg:text-[8vw] text-[16vw]">
          <h1 className="absolute w-full text-center lg:text-[8vw] text-[16vw] 
           uppercase">
            prjects
          </h1>
          <div className="moveLink absolute top-0 flex bg-[#D3FD50] whitespace-nowrap">
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
          </div>
        </div></Link>
        <Link to={'/agence'} onClick={()=>{setNavOpen(false)}}>
        <div className="Link origin-top relative border-t-2 w-full text-white  border-white  lg:h-[18vh] h-[9vh] bg-black justify-center overflow-hidden z-0">
          <h1 className="absolute w-full text-center uppercase lg:text-[8vw] text-[16vw]">
            agence
          </h1>
          <div className="moveLink absolute top-0 flex bg-[#D3FD50] whitespace-nowrap">
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
          </div>
        </div></Link>
        <div className="Link origin-top relative border-t-2 w-full text-white  border-white  lg:h-[18vh] h-[9vh] bg-black justify-center overflow-hidden z-0 lg:text-[8vw] text-[16vw]">
          <h1 className="absolute w-full text-center lg:text-[8vw] text-[16vw] uppercase">
            contect
          </h1>
          <div className="moveLink absolute top-0 flex bg-[#D3FD50] whitespace-nowrap">
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
          </div>
        </div>
        <div className="Link origin-top relative border-y-2 w-full text-white  border-white  lg:h-[18vh] h-[9vh] bg-black justify-center overflow-hidden z-0 lg:text-[8vw] text-[16vw]">
          <h1 className="absolute w-full text-center lg:text-[8vw] text-[16vw] uppercase">
            about
          </h1>
          <div className="moveLink absolute top-0 flex bg-[#D3FD50] whitespace-nowrap">
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
            <div className="flex items-center movex ">
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                alt="img1"
              />
              <h2 className="whitespace-nowrap h-[9vw] text-[8vw] uppercase py-6 flex items-center pt-10 justify-center">
                to see everything
              </h2>
              <img
                className="h-[6vw] w-[16vw] rounded-full overflow-hidden object-cover shrink-0"
                src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                alt="img2"
              />
            </div>
          </div>
        </div>
      </div>
     </div>
    </div>
  );
};

export default FullScreenNav;
