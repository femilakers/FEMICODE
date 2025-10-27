import React from "react";
import Blog from "./Blog";
import About from "./About";
import Testimony from "./Testimony";

const Home = () => {
  return (
    <>
      <div className="relative flex flex-col items-center justify-center text-center w-full">
        <img
          src="/Image/heroPic.jpg"
          className="w-full h-[500px] object-cover brightness-50 "
          alt="Hero"
        />

        <div className="absolute text-white px-5">
          <h2 className="text-4xl font-bold mb-4">
            We love to build web & mobile apps
          </h2>
          <p className="text-lg max-w-2xl mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione,
            atque.
          </p>
          <button className="px-6 py-3 bg-amber-300 text-black rounded-2xl font-semibold">
            Learn More
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center text-center py-8 ">
        <h3 className="text-2xl font-bold text-blue-400 pb-3">Our Feature</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>

      <div className="flex flex-col-2 items-center justify-center gap-20 p-20 h-2/4 ">
        <div className=" w-[600px] h-2/4 ">
          <img src="/Image/product1.jpg" alt="" className="rounded-lg" />
        </div>

        <div className="w-2/4">
          <h4 className="text-lg font-medium pb-7">
            Minimal and Modern design
          </h4>
          <div>
            <p className="pb-10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam vel
              mollitia ab nostrum commodi nisi unde? Veniam excepturi id animi
              consectetur dolores mollitia atque assumenda vero quod ab,
              necessitatibus vel.
            </p>
            <p className="pb-10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam vel
              mollitia ab nostrum commodi nisi unde? Veniam excepturi id animi
              consectetur dolores mollitia atque assumenda vero quod ab,
              necessitatibus vel.
            </p>
            <button className="px-6 py-3 bg-amber-300 text-black rounded-2xl font-semibold ">
              Learn More
            </button>
          </div>
        </div>
      </div>
      <section className="mt-10">
        <Blog />
        <About/>
        <Testimony/>
      </section>

      <div className="my-10"></div>
    </>
  );
};

export default Home;
