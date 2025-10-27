import React from "react";

const Testimony = () => {
  return (
    <>
      <div className="flex flex-col items-center text-center mx-10 h-[450px] justify-center px-7">
        <h3 className="text-2xl font-bold text-blue-400 pb-10">Testimony</h3>
        <p className="w-3/5 mx-auto font-light pb-5">
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi
          labore praesentium pariatur? Assumenda fuga ipsam, ex praesentium
          blanditiis dolore explicabo error deleniti expedita neque, ad, saepe
          accusamus impedit reprehenderit"
        </p>
        <div className="flex flex-col items-center mt-4 ml-2 md:mt-2">
          <img
            className="w-[40px] h-[40px] md:w-[70px] md:h-[60px] rounded-full"
            src="/Image/review_image.jpg"
            alt="Jane Miller Avatar"
          />
          <div>
            <h3 className="mt-2 text-lg md:text-xl text-slate-700">
              Jane Miller
            </h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimony;
