import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useRef } from "react";
// import exercise from "./photos/work.webp"
// import p1 from "./photos/p1.jpeg"
import p2 from "./photos/p2.jpeg"
import { motion } from "framer-motion";
import joint from "./photos/jointpain.png"
import joint1 from "./photos/joint.png"
import back from "./photos/backpain.png"
import neck from "./photos/neck.png"
import shoulder from "./photos/shoulder.png"
import injury from "./photos/injury.png"
import symptoms from "./photos/symptoms.png"
import pf from "./photos/pf3.jpeg"
import strength from "./photos/strength.jpeg"
import pf4 from "./photos/pf4.jpeg"
import { useNavigate } from "react-router-dom";
const services = [
  { name: "Joint Pain", img: joint1 },
  { name: "Knee Pain", img: joint },
  { name: "Back Pain", img: back },
  { name: "Neck Pain", img: neck },
  { name: "Shoulder Pain", img: shoulder },
  { name: "Sports Injuries", img: injury },
  { name: "Arthritis Care", img: symptoms },
];

const ServicesScroll = () => {
  const scrollRef = useRef(null);
   const navigate = useNavigate();

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === "left" ? -500 : 500, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full p-6 bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg rounded-lg overflow-hidden">
      <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">What Conditions We Treat</h2>
      <div className="relative flex items-center">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 transition"
        >
          <FaArrowLeft size={24} className="text-purple-600" />
        </button>
        <div ref={scrollRef} className="flex space-x-6 overflow-x-auto scrollbar-hide px-10 py-6 w-full" style={{ scrollSnapType: 'x mandatory', whiteSpace: 'nowrap' }}>
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[200px] w-1/6 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-transform transform hover:scale-105 border border-purple-200"
              style={{ scrollSnapAlign: 'start' }}
            >
              <img src={service.img} alt={service.name} className="w-20 h-20 mb-3" />
              <p className="text-center text-lg font-semibold text-gray-700">{service.name}</p>
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 bg-white p-3 rounded-full shadow-md hover:bg-gray-200 transition"
        >
          <FaArrowRight size={24} className="text-purple-600" />
        </button>
      </div>


      <div>
        <section className="flex flex-col md:flex-row items-center bg-gray-100 px-8 md:px-16 py-20">
          {/* Left Image Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="md:w-1/2 flex justify-center md:justify-start"
          >
            <img
              src={strength}
              alt="Physiotherapist"
              className="w-90 h-[300px] md:h-[350px] object-cover rounded-lg shadow-lg"
            />
          </motion.div>

          {/* Right Text Section */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="md:w-1/2 mt-6 md:mt-0 md:pl-10 border-r-4 border-yellow-400"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Offering exceptional levels of care and effective practice
            </h2>
            <p className="mt-4 text-gray-700">
              At Spand Rehab, we pride ourselves on our exceptional levels of physiotherapy care and effective practice.
              Always listening carefully to our clients, we provide bespoke treatment plans with the aim of offering every client
              the most meaningful and sustainable benefits available to them.
            </p>
            <p className="mt-4 text-gray-700">
              Wherever possible, we believe in working to prevent the need for long-term intervention visits by treating early,
              helping to identify any underlying causes, and by supporting clients to maintain a pain-free and active lifestyle.
            </p>
            <p className="mt-4 text-gray-700">
              We are always happy to offer a second opinion service in order to provide further reassurance that you are receiving
              the best possible advice and treatment options.
            </p>

            {/* Animated Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={()=>navigate("/Book")}
              className="mt-6 bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-yellow-500 transition"
            >
              BOOK ONLINE NOW
            </motion.button>
          </motion.div>
        </section>
        <section className="flex flex-col md:flex-row items-center bg-gray-100 px-8 md:px-16 py-20">
          {/* Left Text Section */}
          <div className="md:w-1/2 border-l-4 border-yellow-400 px-6 md:px-10 py-10 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Specialist physiotherapy treatment
            </h2>
            <p className="mt-4 text-gray-700">
              With a combined 20 years of experience, Spand Rehab team of highly specialist practitioners offer a wealth of expertise in musculoskeletal (muscle and joint) problems such as arthritis, back pain, and sports injuries.

              We also offer dedicated expertise in the highly specialist areas of neuro physiotherapy, modified or physiotherapy-led Pilates and pre and postnatal physiotherapy, ensuring every client receives individual, highly specialised treatment, tailored to their requirements.
            </p>
            

            {/* Button */}
            <button onClick={()=>navigate("/Book")} className="mt-6 bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-yellow-500 transition">
              BOOK ONLINE NOW
            </button>
          </div>

          {/* Right Image Section */}
          <div className="md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
            <img
              src={p2}
              alt="Physiotherapist"
              className="w-full max-w-[450px] h-[300px] md:h-[350px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </section>
        <section className="flex flex-col md:flex-row items-center bg-gray-100 px-8 md:px-16 py-20">
          {/* Left Image Section */}
          <div className="md:w-1/2 flex justify-center md:justify-start">
            <img
              src={pf4}
              alt="Physiotherapist"
              className="w-80 md:w-96 rounded-lg shadow-lg"
            />
          </div>

          {/* Right Text Section */}
          <div className="md:w-1/2 mt-6 md:mt-0 md:pl-10 border-r-4  border-yellow-400">
            {/* Content goes here */}

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Our premises
            </h2>
            <p className="mt-4 text-gray-700">
              At ,  Spand Rehab  we pride ourselves on our exceptional levels of physiotherapy care and effective practice.
              Always listening carefully to our clients, we provide bespoke treatment plans with the aim of offering every client
              the most meaningful and sustainable benefits available to them.
            </p>
           

            {/* Button */}
            <button onClick={()=>navigate("/Book")} className="mt-6 bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-yellow-500 transition">
              BOOK ONLINE NOW
            </button>
          </div>
        </section>
        <section className="flex flex-col md:flex-row items-center bg-gray-100 px-8 md:px-16 py-20">
          {/* Left Text Section */}
          <div className="md:w-1/2 border-l-4 border-yellow-400 px-6 md:px-10 py-10 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Our Solution
            </h2>
            <p className="mt-4 text-gray-700">
              At Marple Physiotherapy, we pride ourselves on our exceptional levels of physiotherapy care and effective practice.
              Always listening carefully to our clients, we provide bespoke treatment plans with the aim of offering every client
              the most meaningful and sustainable benefits available to them.
            </p>
            <p className="mt-4 text-gray-700">
              Wherever possible, we believe in working to prevent the need for long-term intervention visits by treating early,
              helping to identify any underlying causes, and by supporting clients to maintain a pain-free and active lifestyle.
            </p>
            <p className="mt-4 text-gray-700">
              We are always happy to offer a second opinion service in order to provide further reassurance that you are receiving
              the best possible advice and treatment options.
            </p>

            {/* Button */}
            <button onClick={()=>navigate("/Book")} className="mt-6 bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-md hover:bg-yellow-500 transition">
              BOOK ONLINE NOW
            </button>
          </div>

          {/* Right Image Section */}
          <div className="md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
            <img
              src={pf}
              alt="Physiotherapist"
              className="w-full max-w-[450px] h-[300px] md:h-[350px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </section>
      </div>


    </div>
  );
};

export default ServicesScroll;
