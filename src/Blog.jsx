import React, { useEffect, useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const Blog = () => {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getData() {
      try {
        const res = await fetch("https://node-tutorial-u74h.onrender.com/event",  
        );
        // const res = await fetch(
        //   "https://gnews.io/api/v4/top-headlines?category=general&lang=en&apikey=db30c60621c56f4ebe3413be163f0033"
        // );
        if (!res.ok) throw new Error("API request failed");

        const result = await res.json();

        // if (result.articles) {
        //   setArticles(result.articles);
        // } else {
        //   setError("No articles found");
        // }
        console.log(result)
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch news");
      }
    }

    getData();
  }, []);

  return (
    // <div className="text-black mt-40">
    //   {/* Blog heading */}
    //   <div className="flex flex-col items-center text-center w-2/4 mx-auto px-7 mb-20">
    //     <h3 className="text-2xl font-bold text-blue-400 pb-3">Our Blog</h3>
    //     <p>
    //       Stay up-to-date with the latest stories around the world. Powered by
    //       GNews API.
    //     </p>
    //   </div>

    //   {/* Error message */}
    //   {error && <p className="text-center text-red-500 mb-5">{error}</p>}

    //   {/* News grid */}
    //   <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-10 ">
    //     {articles.map((item, index) => (
    //       <div key={index} className="bg-gray-100 rounded-lg pb-3 drop-shadow-lg flex flex-col justify-between">
    //         <img
    //           src={item.image}
    //           alt={item.title}
    //           className="rounded-lg w-full h-80 object-cover"
    //         />
    //         <p className="pt-6 px-5 font-medium">{item.title}</p>
    //         <p className="px-5 pb-6 text-sm text-gray-500">
    //           {item.source.name} – {new Date(item.publishedAt).toDateString()}
    //         </p>
    //         <div className="flex items-end justify-end pr-1 w-full h-20">
    //           <a href={item.url} target="_blank" rel="noreferrer">
    //             <button className="px-4 flex items-center justify-end py-3 bg-amber-300 hover:bg-amber-500 text-black rounded-2xl font-semibold">
    //               Read More <FaArrowRightLong className="ml-2" />
    //             </button>
    //           </a>
    //         </div>
    //       </div>
    //     ))}
    //   </div>

    //   {/* View more */}
    //   <div className="flex items-center justify-center py-10">
    //     <button className="px-4 flex items-center justify-end py-3 bg-amber-300 text-black rounded-2xl font-semibold">
    //       View More
    //     </button>
    //   </div>
    // </div>
    <div>
      hello
    </div>
  );
};

export default Blog;
