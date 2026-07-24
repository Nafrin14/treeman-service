import { useParams } from "react-router-dom";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock
} from "react-icons/fi";

import locations from "../data/locations";


function Contact() {

  const { location } = useParams();

  const data =
    locations[location] || locations.syracuse;


  return (

    <section className="bg-gray-50 py-16">


      <div className="mx-auto max-w-7xl px-6">


        {/* Header */}

        <div className="mx-auto mb-12 max-w-3xl text-center">


          <span
            className="
            inline-flex
            rounded-full
            bg-green-100
            px-5
            py-2
            text-sm
            font-semibold
            text-green-700
            "
          >
            Contact Tree Experts
          </span>



          <h1
            className="
            mt-5
            text-3xl
            font-black
            text-gray-900
            md:text-5xl
            "
          >
            Get Your Free Tree Service Estimate
          </h1>



          <p
            className="
            mt-4
            text-lg
            leading-8
            text-gray-600
            "
          >
            Schedule professional tree removal, trimming and complete tree
            care services in {data.city}.
          </p>


        </div>





        <div className="grid gap-8 lg:grid-cols-12">





          {/* Contact Information */}

          <div className="lg:col-span-4">


            <div
              className="
              rounded-3xl
              bg-[#071b12]
              p-7
              text-white
              "
            >


              <h2 className="mb-7 text-2xl font-bold">
                Contact Us
              </h2>



              <div className="space-y-6">


                <ContactItem
                  icon={<FiPhone />}
                  title="Call Us"
                  value={data.phone}
                />



                <ContactItem
                  icon={<FiMail />}
                  title="Email"
                  value={data.email}
                />



                <ContactItem
                  icon={<FiMapPin />}
                  title="Location"
                  value={data.city}
                />



                <ContactItem
                  icon={<FiClock />}
                  title="Working Hours"
                  value="Mon - Sat : 8AM - 6PM"
                />


              </div>


            </div>


          </div>







          {/* Lead Form */}

          <div className="lg:col-span-8">


            <div
              className="
              rounded-3xl
              bg-white
              p-5
              shadow-xl
              md:p-8
              "
            >


              <h2
                className="
                mb-2
                text-2xl
                font-bold
                text-gray-900
                md:text-3xl
                "
              >
                Request Free Estimate
              </h2>



              <p className="mb-5 text-gray-500">
                Fill out the form and our tree service team will contact you shortly.
              </p>





              <iframe
                src={data.contactForm}
                title={`${data.city} Contact Form`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="
                h-[900px]
                w-full
                border-0
                "
              />



            </div>


          </div>



        </div>


      </div>


    </section>

  );

}





function ContactItem({
  icon,
  title,
  value
}) {


  return (

    <div className="flex items-center gap-4">


      <div
        className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        bg-green-700
        "
      >
        {icon}
      </div>




      <div>


        <p className="text-sm text-gray-400">
          {title}
        </p>



        <p className="font-semibold break-all">
          {value}
        </p>



      </div>


    </div>

  );

}


export default Contact;