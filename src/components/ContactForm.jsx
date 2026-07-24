import { useEffect, useRef, useState } from "react";


function ContactForm({ url, city }) {

  const [showForm, setShowForm] = useState(false);
  const formRef = useRef(null);


  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {

          setShowForm(true);
          observer.disconnect();

        }

      },
      {
        rootMargin: "200px",
      }
    );


    if (formRef.current) {
      observer.observe(formRef.current);
    }


    return () => observer.disconnect();

  }, []);



  return (

    <div ref={formRef}>

      {
        showForm ? (

          <iframe
            src={url}
            title={`${city} Contact Form`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="
            h-[900px]
            w-full
            border-0
            "
          />

        ) : (

          <div
            className="
            flex
            h-[900px]
            items-center
            justify-center
            rounded-xl
            bg-gray-50
            text-gray-500
            "
          >
            Loading form...

          </div>

        )

      }

    </div>

  );

}


export default ContactForm;