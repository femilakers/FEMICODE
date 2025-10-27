import React from "react";
import Testimony from "./Testimony";

const About = () => {
  return (
    <>
      <div className="flex flex-col items-center text-center mx-10 h-[450px] justify-center px-7 rounded-lg bg-gray-300">
        <h3 className="text-2xl font-bold text-blue-400 pb-10">About Us</h3>
        <p className="w-2/4 mx-auto pb-5">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi
          labore praesentium pariatur? Assumenda fuga ipsam, ex praesentium
          blanditiis dolore explicabo error deleniti expedita neque, ad, saepe
          accusamus impedit reprehenderit
        </p>
        <button className="px-4 flex items-center justify-end py-3 bg-amber-300 text-black rounded-2xl font-semibold">
          View More
        </button>
      </div>
      
    </>
  );
};

export default About;
