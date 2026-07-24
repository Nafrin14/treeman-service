import { useState } from "react";

import blogTrimming from "../assets/images/tree-trimming.webp";
import blogRemoval from "../assets/images/tree-removal.webp";
import blogStump from "../assets/images/stump-grinding.webp";


function Blog({ data }) {

  const [expanded, setExpanded] = useState(null);


  const blogs = [

    {
      title: "How Often Should You Trim Your Trees?",
      date: "July 2026",
      image: blogTrimming,
      description:
        "Regular tree trimming helps maintain healthy growth, improve appearance, and prevent dangerous branches.",
      fullDescription:
        "Regular tree trimming keeps your trees healthy and safe. Professional trimming removes damaged branches, improves sunlight exposure, and helps prevent future tree problems. Our experts use safe methods to maintain the natural shape of your trees."
    },


    {
      title: "Signs You Need Professional Tree Removal",
      date: "June 2026",
      image: blogRemoval,
      description:
        "Learn the common warning signs that a tree may become a safety risk to your home or property.",
      fullDescription:
        "Trees that are damaged, leaning, diseased, or growing too close to buildings can become dangerous. Professional tree removal ensures the job is completed safely with proper equipment and experience."
    },


    {
      title: "Benefits of Professional Stump Grinding",
      date: "May 2026",
      image: blogStump,
      description:
        "Removing old tree stumps improves your landscape and creates a safer outdoor environment.",
      fullDescription:
        "Old stumps can attract insects, take up valuable space, and make lawn maintenance difficult. Stump grinding removes unwanted stumps and helps restore a clean, beautiful outdoor area."
    }

  ];


  return (

    <section className="bg-gray-50 py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


        <div className="mb-14 text-center">


          <p className="mb-3 font-semibold text-green-700">
            Our Blog
          </p>


          <h2 className="text-3xl font-bold text-[#071b12] md:text-5xl">
            Tree Care Tips & Information
          </h2>


          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
            Helpful information about tree maintenance, safety, and
            professional tree services in {data.city}.
          </p>


        </div>



        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">


          {blogs.map((blog) => (

            <article
              key={blog.title}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:shadow-xl"
            >


              <img
                src={blog.image}
                alt={blog.title}
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
                className="h-60 w-full object-cover"
              />



              <div className="p-8">


                <p className="mb-3 font-medium text-green-700">
                  {blog.date}
                </p>



                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  {blog.title}
                </h3>



                <p className="leading-7 text-gray-600">
                  {blog.description}
                </p>



                {
                  expanded === blog.title && (

                    <p className="mt-4 leading-7 text-gray-600">
                      {blog.fullDescription}
                    </p>

                  )
                }



                <button
                  onClick={() =>
                    setExpanded(
                      expanded === blog.title
                        ? null
                        : blog.title
                    )
                  }
                  className="mt-5 font-semibold text-green-700 transition hover:text-green-900"
                >
                  {
                    expanded === blog.title
                      ? "Read Less ↑"
                      : "Read More →"
                  }
                </button>


              </div>


            </article>

          ))}


        </div>


      </div>


    </section>

  );

}


export default Blog;