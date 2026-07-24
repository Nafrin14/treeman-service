import treeRemoval from "../assets/images/tree-removal.webp";
import treeTrimming from "../assets/images/tree-trimming.webp";
import stumpGrinding from "../assets/images/stump-grinding.webp";
import emergencyTree from "../assets/images/emergency-tree.webp";
import treePruning from "../assets/images/tree-pruning.webp";
import landClearing from "../assets/images/land-clearing.webp";


function Services({ data }) {

  const services = [

    {
      title: "Tree Removal",
      image: treeRemoval,
      description:
        "Safe and professional tree removal services for damaged, dangerous, and unwanted trees."
    },

    {
      title: "Tree Trimming",
      image: treeTrimming,
      description:
        "Expert tree trimming services to improve tree health, safety, and appearance."
    },

    {
      title: "Stump Grinding",
      image: stumpGrinding,
      description:
        "Complete stump grinding services to remove unwanted stumps from your property."
    },

    {
      title: "Emergency Tree Service",
      image: emergencyTree,
      description:
        "Fast emergency tree services for storm damage and dangerous tree situations."
    },

    {
      title: "Tree Pruning",
      image: treePruning,
      description:
        "Professional pruning services to keep your trees healthy and well maintained."
    },

    {
      title: "Land Clearing",
      image: landClearing,
      description:
        "Reliable land clearing services for residential and commercial properties."
    }

  ];


  return (

    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


        <div className="mb-14 text-center">

          <p className="mb-3 font-semibold text-green-700">
            Our Services
          </p>


          <h2 className="text-3xl font-bold text-[#071b12] md:text-5xl">
            Professional Tree Services in {data.city}
          </h2>


          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-600">
            We provide reliable tree care solutions with quality workmanship,
            safety, and customer satisfaction.
          </p>


        </div>



        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">


          {services.map((service) => (

            <div
              key={service.title}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:shadow-xl"
            >


              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                decoding="async"
                width="800"
                height="500"
                className="h-64 w-full object-cover"
              />



              <div className="p-7">


                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {service.title}
                </h3>



                <p className="leading-7 text-gray-600">
                  {service.description}
                </p>



                <a
                  href="#contact"
                  className="mt-5 inline-block font-semibold text-green-700 transition hover:text-green-900"
                >
                  Get Free Estimate →
                </a>


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>

  );

}


export default Services;