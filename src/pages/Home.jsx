import { useParams } from "react-router-dom";
import { lazy, Suspense } from "react";

import locations from "../data/locations";
import Hero from "../components/Hero";


const About = lazy(() => import("./About"));
const Services = lazy(() => import("./Services"));
const Blog = lazy(() => import("./Blog"));
const Contact = lazy(() => import("./Contact"));


function Home() {

  const { location } = useParams();

  const data =
    locations[location] || locations.syracuse;


  return (

    <main>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen scroll-mt-20"
      >
        <Hero data={data} />
      </section>


      <Suspense
        fallback={
          <div className="py-20 text-center">
            Loading...
          </div>
        }
      >

        {/* About Section */}
        <section
          id="about"
          className="scroll-mt-20"
        >
          <About data={data} />
        </section>


        {/* Services Section */}
        <section
          id="services"
          className="scroll-mt-20"
        >
          <Services data={data} />
        </section>


        {/* Blog Section */}
        <section
          id="blog"
          className="scroll-mt-20"
        >
          <Blog data={data} />
        </section>


        {/* Contact Section */}
        <section
          id="contact"
          className="scroll-mt-20"
        >
          <Contact data={data} />
        </section>


      </Suspense>


      {/* CTA Section */}
      <section className="bg-green-900 py-16">

        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">

          <h2 className="mb-5 text-3xl font-bold text-white md:text-4xl">
            Need Professional Tree Service?
          </h2>


          <p className="mx-auto mb-8 max-w-2xl text-green-100">
            Contact our team today for a free estimate.
          </p>


          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 font-semibold text-green-900 transition hover:bg-gray-100"
          >
            Get Free Estimate
          </a>


        </div>

      </section>


    </main>

  );

}


export default Home;