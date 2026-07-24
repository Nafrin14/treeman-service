import aboutImage from "../assets/images/about-tree.webp";


function About({ data }) {

  return (

    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">


          {/* Image */}

          <div>

            <img
              src={aboutImage}
              alt="TreeMan Service team"
              loading="lazy"
              decoding="async"
              width="800"
              height="450"
              className="
              h-[450px]
              w-full
              rounded-3xl
              object-cover
              shadow-lg
              "
            />

          </div>





          {/* Content */}

          <div>


            <p className="mb-3 font-semibold text-green-700">
              About TreeMan Service
            </p>



            <h2
              className="
              mb-6
              text-3xl
              font-bold
              leading-tight
              text-[#071b12]
              md:text-5xl
              "
            >
              Professional Tree Care Experts
              Serving {data.city}, {data.state}
            </h2>




            <p className="mb-5 leading-8 text-gray-600">

              TreeMan Service provides reliable and professional tree care
              solutions for homeowners and businesses. Our skilled team
              handles tree removal, tree trimming, stump grinding, and
              emergency tree services with safety as our top priority.

            </p>




            <p className="mb-8 leading-8 text-gray-600">

              We understand the importance of maintaining safe and beautiful
              outdoor spaces. Every project is completed with quality
              workmanship, modern equipment, and customer-focused service.

            </p>





            {/* Stats */}

            <div className="grid grid-cols-2 gap-5">


              <div className="rounded-xl bg-green-50 p-5">

                <h3 className="text-3xl font-bold text-green-800">
                  10+
                </h3>

                <p className="text-gray-600">
                  Years Experience
                </p>

              </div>




              <div className="rounded-xl bg-green-50 p-5">

                <h3 className="text-3xl font-bold text-green-800">
                  1000+
                </h3>

                <p className="text-gray-600">
                  Happy Customers
                </p>

              </div>


            </div>


          </div>


        </div>


      </div>


    </section>

  );

}


export default About;