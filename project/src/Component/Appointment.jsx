import React, { useState, useEffect } from "react";
import Process from "./Process";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const PhysiotherapyBooking = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    city: "",
    date: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setFormData((prev) => ({ ...prev, date: today }));
  }, []);

  const fetchUserData = async () => {
    try {
      const userResponse = await axios.get(`${API_URL}/api/user/getUser`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      if (userResponse.data.success) {
        setFormData((prev) => ({
          ...prev,
          name: userResponse.data.user.name,
          phoneNumber: userResponse.data.user.phoneNumber,
        }));
      } else {
        toast.error(userResponse.data.message);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {

    if (token) {
      fetchUserData();
    }else{
      toast.info("Please login first");
      navigate("/login");
    }
  }, [token]);

  const handleSubmit = async (e) => {

    e.preventDefault();
    if(!token){
      toast.info("Please login first");
      navigate("/login");
    }
    // You can handle API submission here
    try {
      const response = await axios.post(
        `${API_URL}/api/bookAppointment/createAppointment`,
        {
          ...formData,
          date: new Date().toISOString().split("T")[0],
          bookingType: "offline",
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
          city: "",
        });
        fetchUserData();
            const today = new Date().toISOString().split("T")[0];
          setFormData((prev) => ({ ...prev, date: today }));
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <div className="relative flex flex-col md:flex-row items-center justify-between bg-[#F1FAEE] text-[#457B9D] px-6 md:px-16 py-12">
        {/* Left Section - Hero Text */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold">
            Online Physiotherapy <br />
            <span className="text-yellow-500">Consultation At Home</span>
          </h1>
        </div>

        {/* Right Section - Booking Form (Moved Down) */}
        <div className="relative w-full md:w-1/3 mt-16 md:mt-24">
          <div className="bg-white text-[#457B9D] rounded-lg shadow-lg p-6 md:p-8 relative">
            {/* Icon at Top */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-yellow-500 rounded-full p-3 border-4 border-white">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3209/3209990.png"
                alt="Doctor Icon"
                className="w-10 h-10"
              />
            </div>

            {/* Form Heading */}
            <h2 className="text-xl font-semibold text-center mt-6">
              Home Visit
            </h2>

            {/* Form Inputs */}
            <form onSubmit={handleSubmit}>
              <div className="mt-4">
                <label className="text-sm font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  readOnly
                  placeholder="Please provide your name"
                  className="w-full px-4 py-2 border rounded mt-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#457B9D]"
                />
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium">Mobile Number*</label>
                <input
                  type="text"
                  name="phoneNumber"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  readOnly
                  placeholder="To coordinate with you"
                  className="w-full px-4 py-2 border rounded mt-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#457B9D]"
                />
              </div>

                 <div className="mt-4">
                  <label className="text-sm font-medium">Date*</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                readOnly
                className="w-full px-4 py-2 border rounded-md bg-gray-100 cursor-not-allowed"
              />
            </div>

              <div className="mt-4">
                <label className="text-sm font-medium">City*</label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded mt-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#457B9D]"
                >
                  <option value="">Service Needed In?</option>
                  <option value="Bhopal">Bhopal</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Indore">Indore</option>
                </select>
              </div>

              <p className="text-xs mt-4">
                *I authorize Portea representative to contact me. I understand
                that this will override the DND status on my mobile number.
              </p>

              <button
                type="submit"
                className="w-full bg-[#457B9D] text-white font-bold py-3 rounded mt-4 hover:bg-[#345E72] transition"
              >
                BOOK APPOINTMENT →
              </button>
            </form>
          </div>
        </div>
      </div>
      <Process></Process>
    </div>
  );
};

export default PhysiotherapyBooking;
