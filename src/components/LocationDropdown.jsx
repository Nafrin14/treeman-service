import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiChevronDown,
  FiMapPin
} from "react-icons/fi";


function LocationDropdown() {

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const dropdownRef = useRef(null);


  const locations = [
    {
      name: "Syracuse",
      slug: "syracuse"
    },
    {
      name: "Rochester",
      slug: "rochester"
    }
  ];



  const changeLocation = (city) => {

    navigate(`/${city}`);

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    setOpen(false);

  };





  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {

        setOpen(false);

      }

    };


    document.addEventListener(
      "mousedown",
      handleClickOutside
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };


  }, []);




  return (

    <div
      ref={dropdownRef}
      className="relative"
    >


      <button
        onClick={() => setOpen(!open)}
        className="
        flex
        items-center
        gap-2
        font-medium
        text-gray-700
        transition
        hover:text-green-700
        "
      >

        <FiMapPin
          size={18}
          className="text-green-700"
        />


        Location



        <FiChevronDown
          size={18}
          className={`
          transition-transform
          duration-300
          ${open ? "rotate-180" : ""}
          `}
        />

      </button>





      {
        open && (

          <div
            className="
            absolute
            left-0
            top-12
            w-52
            rounded-2xl
            border
            border-gray-100
            bg-white/95
            p-2
            shadow-2xl
            backdrop-blur-lg
            "
          >


            {
              locations.map((location) => (

                <button
                  key={location.slug}
                  onClick={() =>
                    changeLocation(location.slug)
                  }
                  className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-4
                  py-3
                  text-gray-700
                  transition
                  hover:bg-green-50
                  hover:text-green-700
                  "
                >

                  <FiMapPin
                    className="text-green-600"
                  />

                  {location.name}

                </button>

              ))
            }


          </div>

        )
      }


    </div>

  );

}


export default LocationDropdown;