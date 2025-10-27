import React from "react";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="flex md:grid-cols-4 justify-between bg-gray-800 text-white py-5 px-14">
      <div className="w-1/4">
        <h3 className="text-blue-400 text-lg pb-3 font-medium">About Us</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa
          reiciendis obcaecati quod iure hic dolores minus quidem dolorum
          quisquam. Perferendis voluptates, quae iusto ut expedita corporis
          vitae neque sint adipisci.
        </p>
      </div>

      <div>
        <h3 className="text-blue-400 text-lg pb-3 font-medium">Features</h3>
        <div className="flex flex-col text-white tag">
          <a href="/about">About</a>
          <a href="/Testimonial">Testimonial</a>
          <a href="#">services</a>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <h3 className="text-blue-400 text-lg pb-3 font-medium ">Follow us</h3>
        <div className="flex flex-row justify-between gap-5 text-2xl ft">
          <span>
            <FaFacebook />
          </span>
          <span>
            <FaTwitter />
          </span>
          <span>
            <FaGithub />
          </span>
          <span>
            <FaLinkedin />
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-cyan-400 font-semibold mb-2">
          Subscribe Newsletter
        </h3>
        <form className="flex border border-amber-400 rounded-2xl">
          <input
            type="email"
            placeholder="Enter email"
            className="px-4 py-2  outline-none text-gray-500"
          />
          <button
            type="submit"
            className="bg-amber-300 text-gray-800 font-semibold px-6 rounded-r-2xl hover:bg-yellow-500"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Footer;
