import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";

const PhysioconnectForm = () => {
  const navigate = useNavigate();

  const [isChecked, setIsChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [degree, setDegree] = useState("");
  const [specializations, setSpecializations] = useState([]);
  const [serviceType, setServiceType] = useState("");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState({});
  // const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!name?.trim()) newErrors.name = "Full name is required.";
    if (!phoneNumber?.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^\d{10}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "Phone must be 10 digits.";
    }

    if (!email?.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email format is invalid.";
    }

    if (!degree) newErrors.degree = "Degree is required.";
    if (specializations.length === 0) {
      newErrors.specializations = "Please select at least one specialization.";
    }
    if (!serviceType) newErrors.serviceType = "Please select a service type.";

    if (!isChecked) newErrors.terms = "You must agree to the terms.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSpecializationChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSpecializations((prev) => [...prev, value]);
    } else {
      setSpecializations((prev) => prev.filter((item) => item !== value));
    }
  };

  const handlePhysioconnectForm = async () => {
    setLoading(true);
    const formData = {
      name,
      phoneNumber,
      email,
      degree,
      specializations,
      serviceType,
    };
    console.log("formData", formData);
    if (validate()) {
      try {
        const response = await axios.post(
          `${API_URL}/api/physioconnect/createPhysioconnect`,
          {
            ...formData,
          }
        );
        console.log("response", response);
        if (response.data.success) {
          setLoading(false);
          toast.success(response.data.message);
          navigate("/Physioconnect");
        } else {
          setLoading(false);
          toast.error(response.data.message);
        }
      } catch (err) {
        setLoading(false);
        console.log(err);
      }
    } else {
      setLoading(false);
      toast.error("Please fix the errors before booking.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h2 className="text-5xl font-bold text-green-600 mb-6">
        Physioconnect Form
      </h2>
      <div className="w-full bg-white p-6 rounded-lg shadow-md max-w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              name="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Phone Number"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {errors.phoneNumber && (
              <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Id"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Degree */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Degree</label>
            {[
              "Bachelor of Physiotherapy/Physical Therapy (BPT)",
              "Bachelor of Occupational Therapy (BOT)",
              "Diploma in Physiotherapy",
              "Master in Physiotherapy (MPT)",
              "PhD in Physiotherapy",
            ].map((deg, i) => (
              <label key={i} className="block">
                <input
                  type="radio"
                  name="degree"
                  value={deg}
                  checked={degree === deg}
                  onChange={(e) => setDegree(e.target.value)}
                  className="mr-2"
                />
                {deg}
              </label>
            ))}
            {errors.degree && (
              <p className="text-red-500 text-sm mt-1">{errors.degree}</p>
            )}
          </div>

          {/* Specialization */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">Specialization</label>
            {[
              "Sports Rehabilitation",
              "Neurology",
              "Chiropractor",
              "Elderly Care",
              "Pediatric",
              "Women's Health",
              "Orthopedic",
            ].map((spec, i) => (
              <label key={i} className="inline-block mr-4 mb-2">
                <input
                  type="checkbox"
                  value={spec}
                  checked={specializations.includes(spec)}
                  onChange={handleSpecializationChange}
                  className="mr-2"
                />
                {spec}
              </label>
            ))}
            {errors.specializations && (
              <p className="text-red-500 text-sm mt-1">
                {errors.specializations}
              </p>
            )}
          </div>

          {/* Type of Service */}
          <div className="mb-4">
            <label className="block font-semibold mb-2">
              Which type of service you provide
            </label>
            {["Clinic", "Home Care"].map((type, i) => (
              <label key={i} className="inline-block mr-6">
                <input
                  type="radio"
                  name="serviceType"
                  value={type}
                  checked={serviceType === type}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mr-2"
                />
                {type}
              </label>
            ))}
            {errors.serviceType && (
              <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-4">
          <input
            type="checkbox"
            id="terms"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            className="mt-1 h-5 w-5 text-green-600 border-gray-300 rounded focus:ring-green-400 cursor-pointer"
          />
          <label htmlFor="terms" className="text-gray-600 text-sm">
            I have read and agree to physio
            <a href="#" className="text-green-600 font-semibold ml-1">
              Terms of Use
            </a>{" "}
            and
            <a href="#" className="text-green-600 font-semibold ml-1">
              Privacy Policy
            </a>
            .
            {errors.terms && (
              <p className="text-red-500 text-sm mt-1">{errors.terms}</p>
            )}
          </label>
        </div>

        <div className="flex justify-center items-center gap-2">
          <button
            onClick={handlePhysioconnectForm}
            className="px-10 py-4 bg-green-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-green-700 transition-all"
          >
            {loading ? "Booking Physio..." : "Book a Physio"}
          </button>
          <div
            className="px-10 py-4 bg-gray-400 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-gray-700 transition-all cursor-pointer"
            onClick={() => {
              navigate("/Physioconnect");
            }}
          >
            Cancel
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhysioconnectForm;
