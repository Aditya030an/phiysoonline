import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import home1 from "./photos/home-bg.mp4";
import ac1 from "./photos/pnf1.svg";
import ac2 from "./photos/pnf2.png";
import Offering from "./Offering";
import axios from "axios";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";

const Home = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [loading , setLoading] = useState(false);
  const [previousBookingTime, setPreviousBookingTime] = useState([]);
  const [isChecked, setIsChecked] = useState(false);
  const [appointmentData, setAppointmentData] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    category: "",
    date: "",
    time: "",
  });

  const [errors, setErrors] = useState({});
  // const navigate = useNavigate();

  // useEffect(() => {
  //   const today = new Date().toISOString().split("T")[0];
  //   setFormData((prev) => ({ ...prev, date: today }));
  // }, []);

  // const timeSlots = [];
  // for (let hour = 7; hour <= 19; hour++) {
  //   const formattedHour =
  //     hour < 12
  //       ? `${hour < 10 ? "0" + hour : hour}:00 am`
  //       : `${hour - 12}:00 pm`;
  //   timeSlots.push(formattedHour);
  // }

  const timeSlots = [];

  let currentTime = new Date();
  let currentHour = currentTime.getHours();

  // Round up to next hour if minutes > 0
  if (currentTime.getMinutes() > 0) {
    currentHour += 1;
  }

  const endHour = 19; // 7:00 PM

  for (let hour = currentHour; hour <= endHour; hour++) {
    let period = hour < 12 ? "am" : "pm";
    let displayHour = hour % 12 === 0 ? 12 : hour % 12;
    let formattedHour = `${displayHour}:00 ${period}`;
    timeSlots.push(formattedHour);
  }

  const validate = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) newErrors.name = "Full name is required.";
    if (!formData?.phoneNumber?.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^\d{10}$/.test(formData?.phoneNumber)) {
      newErrors.phoneNumber = "Phone must be 10 digits.";
    }

    if (!formData?.email?.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData?.email)) {
      newErrors.email = "Email format is invalid.";
    }

    if (!formData?.category) newErrors.category = "Please select a category.";
    if (!formData?.time) newErrors.time = "Please select a time.";

    if (!isChecked) newErrors.terms = "You must agree to the terms.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  console.log("token" ,token);

  const fetchUserData = async () => {
    try {
      const userResponse = await axios.get(`${API_URL}/api/user/getUser`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      console.log("user response" , userResponse);
      if (userResponse.data.success) {
        setFormData((prev) => ({
          ...prev,
          name: userResponse?.data?.user?.name,
          email: userResponse?.data?.user?.email,
          phoneNumber: userResponse?.data?.user?.phoneNumber,
        }));
      } else {
        toast.error(userResponse.data.message);
      }

      const appointmentResponse = await axios.get(
        `${API_URL}/api/bookAppointment/getUserBookingAppointment`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
       if (appointmentResponse.data.success) {
        const appointmentData = appointmentResponse.data.data;
        setAppointmentData(appointmentData);
        console.log("formData.date", formData.date);
        console.log("appointmentData", appointmentData);

        const selectedDate = new Date(formData.date)
          .toISOString()
          .split("T")[0];

        const filteredTimes = appointmentData
          .filter((appt) => {
            const apptDate = new Date(appt.date).toISOString().split("T")[0];
            return apptDate === selectedDate;
          })
          .map((appt) => appt.time);

        setPreviousBookingTime(filteredTimes);
      }  else {
        toast.error(appointmentResponse.data.message);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  console.log("previous booked " , previousBookingTime);

  useEffect(() => {
    if (token) {
      fetchUserData();
    }
  }, [token]);

   useEffect(() => {
    if (formData.date) {
      const selectedDate = new Date(formData.date).toISOString().split("T")[0];
      const filteredTimes = appointmentData
        .filter((appt) => {
          const apptDate = new Date(appt.date).toISOString().split("T")[0];
          return apptDate === selectedDate;
        })
        .map((appt) => appt.time);
      setPreviousBookingTime(filteredTimes);
    }
  }, [formData.date]);

  const handleBookAppointment = async () => {
    setLoading(true);
    if(!token){
      toast.info("Please login first");
      navigate("/login");
    }
    console.log("formData", formData);
    if (validate()) {
      try {
        const response = await axios.post(
          `${API_URL}/api/bookAppointment/createAppointment`,
          {
            ...formData,
            bookingType: "online",
          },
          {
            headers: {
              token: localStorage.getItem("token"),
            },
          }
        );
        console.log("response", response);
        if (response.data.success) {
          toast.success(response.data.message);
          setFormData({
            category: "",
            time: "",
            date: "",
          });
          fetchUserData();
          setIsChecked(false);
        } else {
          toast.error(response.data.message);
        }
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.log(err);
      }
    } else {
      setLoading(false);
      toast.error("Please fix the errors before booking.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber" && !/^\d{0,10}$/.test(value)) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative w-full h-screen bg-black text-white">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={home1} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
          <p className="text-yellow-400 italic text-lg mb-2">
            Expert Physiotherapy Care for Effective Pain Relief
          </p>
          <h1 className="text-5xl font-bold">
            Professional Guidance & <br /> Proven Treatment
          </h1>
          <div className="mt-6">
            <button
              onClick={() => navigate("/Book")}
              className="cursor-pointer bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold uppercase"
            >
              Book Online Now
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-10 h-10 border-2 border-yellow-400 flex items-center justify-center rounded-full">
            <span className="text-yellow-400 text-xl">↓</span>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <section className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-10">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 leading-snug">
              Welcome to our peaceful and nurturing holistic healing wellness
              space.
            </h1>
            <div className="w-20 h-1 bg-yellow-500 mt-4"></div>
          </div>

          <div className="text-gray-700 text-lg">
            <p className="mb-4">
              At our clinic, we believe in the perfect synergy of physiotherapy
              and Pilates, blending expert care with mindful movement to guide
              you towards optimal health and well-being.
            </p>
            <p className="mb-4">
              Under the expertise of Dr. Mayank Gupta (BPT), we provide
              specialized care in Physical Medicine and Rehabilitation.
            </p>
            <p>
              Consistently delivering the highest levels of quality care, we are
              able to maximise the outcome of physiotherapy treatment.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center items-center gap-8">
          <img src={ac1} alt="Logo 1" className="h-32" />
          <img src={ac2} alt="Logo 2" className="h-32" />
          <img src="/logo3.png" alt="Logo 3" className="h-28" />
          <img src="/logo4.png" alt="Logo 4" className="h-28" />
        </div>
      </section>

      {/* Booking Form */}
      <div className="flex flex-col items-center justify-center py-10 px-6 w-full bg-gray-50">
        <h2 className="text-3xl font-bold text-yellow-400 mb-6">
          Book Free Session
        </h2>
        <div className="w-full bg-white p-6 rounded-lg shadow-md max-w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                readOnly={token ? true : false}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number"
                readOnly={token ? true : false}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phoneNumber}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Id"
                readOnly={token ? true : false}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Select Category</option>
                <option>Physiotherapy</option>
                <option>Fitness</option>
                <option>Nutrition</option>
                <option>Wellness</option>
                <option>Rehabilitation</option>
                <option>Joint Pain</option>
                <option>Knee Pain</option>
                <option>Back Pain</option>
                <option>Neck Pain</option>
                <option>Shoulder Pain</option>
                <option>Sports Injuries</option>
                <option>Arthritis Care</option>
                <option>Other</option>
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category}</p>
              )}
            </div>

            <div>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-md bg-white cursor-pointer"
                min={new Date().toISOString().split("T")[0]}
                // max={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
              />
            </div>

            <div>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Select Time</option>
                {timeSlots.length > 0 ? (
                  timeSlots.map((slot) => (
                    <option
                      key={slot}
                      value={slot}
                      disabled={previousBookingTime.includes(slot)}
                    >
                      {slot} {previousBookingTime.includes(slot) && "(Booked)"}
                    </option>
                  ))
                ) : (
                  <option value="">No slots available</option>
                )}
              </select>
              {errors.time && (
                <p className="text-red-500 text-sm mt-1">{errors.time}</p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-4">
            <input
              type="checkbox"
              id="terms"
              checked={isChecked}
              onChange={() => setIsChecked(!isChecked)}
              className="mt-1 h-5 w-5 text-yellow-400 border-gray-300 rounded focus:ring-yellow-400 cursor-pointer"
            />
            <label htmlFor="terms" className="text-gray-600 text-sm">
              I have read and agree to physio
              <a href="#" className="text-yellow-400 font-semibold ml-1">
                Terms of Use
              </a>{" "}
              and
              <a href="#" className="text-yellow-400 font-semibold ml-1">
                Privacy Policy
              </a>
              .
              {errors.terms && (
                <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
              )}
            </label>
          </div>

          <div className="flex justify-center items-center">
            <button
              onClick={handleBookAppointment}
              className="px-10 py-4 bg-yellow-400 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-all"
            >
              {loading ? "Booking..." : "Book Free Session" }
            </button>
          </div>
        </div>
      </div>

      <Offering />
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 px-6 text-center">
      <div className="inline-block bg-green-100 text-green-800 px-5 py-2 rounded-full text-sm font-medium mb-6 shadow-sm animate-fade-in">
        About The Opportunity
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
        Unlock New Opportunities with{" "}
        <span className="text-green-700">Physio Connect</span>
      </h2>

      <p className="max-w-3xl mx-auto text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
        Joining Physio Connect is more than just an opportunity — it's a
        gateway to a thriving community of physiotherapists who are dedicated
        to excellence in care and collaboration. By enrolling, you’ll not only
        enhance your skills and resources but also open the door to new revenue
        streams. Embrace the future of physiotherapy today.
      </p>

      <a href="/Physioconnect" target="_blank" rel="noopener noreferrer">
  <button className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold px-8 py-3 rounded-full transition duration-300 shadow-md hover:shadow-lg">
    Connect with Physio Connect
  </button>
</a>
    </section>
    </div>
  );
};

export default Home;
