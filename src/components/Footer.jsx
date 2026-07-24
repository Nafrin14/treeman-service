import { Link } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";

import locations from "../data/locations";


function Footer({ location }) {

  const currentLocation =
    location || "syracuse";


  const data =
    locations[currentLocation] || locations.syracuse;



  const serviceLinks = [
    "Tree Removal",
    "Tree Trimming",
    "Stump Grinding",
    "Emergency Tree Service",
    "Tree Pruning",
  ];


  const quickLinks = [
    {
      name: "Home",
      id: "home",
    },
    {
      name: "About Us",
      id: "about",
    },
    {
      name: "Services",
      id: "services",
    },
    {
      name: "Blog",
      id: "blog",
    },
    {
      name: "Contact",
      id: "contact",
    },
  ];



  return (

    <footer className="bg-[#071b12] text-white">


      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">


        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">



          {/* Company */}

          <div>

            <h2 className="mb-4 text-2xl font-bold">
              {data.name}
            </h2>


            <p className="leading-7 text-gray-300">
              Professional tree removal, trimming and complete tree
              care services for residential and commercial properties.
            </p>


          </div>




          {/* Services */}

          <div>

            <h3 className="mb-5 text-xl font-semibold">
              Services
            </h3>


            <ul className="space-y-3 text-gray-300">

              {
                serviceLinks.map((service) => (

                  <li key={service}>

                    <Link
                      to={`/${currentLocation}#services`}
                      className="transition hover:text-green-400"
                    >
                      {service}
                    </Link>

                  </li>

                ))
              }

            </ul>


          </div>





          {/* Contact */}

          <div>

            <h3 className="mb-5 text-xl font-semibold">
              Contact
            </h3>


            <div className="space-y-4 text-gray-300">


              <p className="flex items-center gap-3">
                <FiPhone className="text-green-400" />
                {data.phone}
              </p>


              <p className="flex items-center gap-3">
                <FiMail className="text-green-400" />
                {data.email}
              </p>


              <p className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-green-400" />
                {data.address}
              </p>


            </div>


          </div>





          {/* Quick Links */}

          <div>


            <h3 className="mb-5 text-xl font-semibold">
              Quick Links
            </h3>


            <ul className="space-y-3 text-gray-300">

              {
                quickLinks.map((link) => (

                  <li key={link.id}>

                    <Link
                      to={`/${currentLocation}#${link.id}`}
                      className="transition hover:text-green-400"
                    >
                      {link.name}
                    </Link>

                  </li>

                ))
              }


            </ul>


          </div>


        </div>


      </div>





      <div className="border-t border-white/20">


        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-8">


          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} {data.name}. All Rights Reserved.
          </p>



          <div className="flex gap-6 text-sm">


            <Link
              to={`/${currentLocation}/terms`}
              className="text-gray-300 transition hover:text-green-400"
            >
              Terms & Conditions
            </Link>


            <Link
              to={`/${currentLocation}/privacy`}
              className="text-gray-300 transition hover:text-green-400"
            >
              Privacy Policy
            </Link>


          </div>


        </div>


      </div>


    </footer>

  );

}


export default Footer;