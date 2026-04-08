import React from "react";

const ProjectCard = (props) => {
  return (
    <>
      <div className="w-1/2 group h-full hover:rounded-[4vw] overflow-hidden transition-all rounded-none relative ">
        <img className="h-full w-full object-cover" src={props.img1} />
        <div className="absolute opacity-0 group-hover:opacity-100 bg-black/10 h-full w-full top-0 left-0 flex justify-center items-center overflow-hidden transition-all">
          <h2 className="font-[font2] text-4xl uppercase border-4 rounded-full pt-1 px-4 border-white text-white">
            view project
          </h2>
        </div>
      </div>
      <div className="w-1/2 group h-full hover:rounded-[4vw] overflow-hidden transition-all rounded-none relative ">
        <img className="h-full w-full object-cover" src={props.img2} />
        <div className="absolute opacity-0 group-hover:opacity-100 bg-black/10 h-full w-full top-0 left-0 flex justify-center items-center overflow-hidden transition-all">
          <h2 className="font-[font2] text-4xl uppercase border-4 rounded-full pt-1 px-4 border-white text-white">
            view project
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
