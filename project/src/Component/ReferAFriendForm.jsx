import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {useNavigate} from "react-router-dom";

const API_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8080";

const generateReferralCode = () => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

const ReferAFriendForm = () => {
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [referralCode, setReferralCode] = useState(generateReferralCode());
  const [friendEmail, setFriendEmail] = useState("");
  const [friendName, setFriendName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const fetchUserData = async () => {
    if (!localStorage.getItem("token")) {
      toast.error("You need to be logged in to refer a friend.");
      return;
    }
    try {
      const userResponse = await axios.get(`${API_URL}/api/user/getUser`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      if (userResponse.data.success) {
        setUserEmail(userResponse.data.user.email);
        setUserName(userResponse.data.user.name);
      } else {
        toast.error(userResponse.data.message);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast.error("Error fetching user data.");
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!friendEmail || !friendName) {
      toast.error("Please fill in all fields.");
      return;
      setIsLoading(false);
    }

    if (userEmail === friendEmail) {
      toast.error("You cannot refer yourself.");
      return;
      setIsLoading(false);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(friendEmail)) {
      toast.error("Please enter a valid email address for your friend.");
      return;
      setIsLoading(false);
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/referAFriend/createReferAFriend`,
        {
          userEmail,
          userName,
          referralCode,
          friendEmail,
          friendName,
        },
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      if (response.data.success) {
        toast.success("Referral sent successfully!");
        setFriendEmail("");
        setFriendName("");
        setIsLoading(false);
        navigate("/dashboard");
      } else {
        toast.error(response.data.message || "Something went wrong.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Referral error:", error);
      toast.error("Failed to send referral.");
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6 mt-20">
      <h2 className="text-2xl font-bold mb-4 text-center">Refer a Friend</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Your Name:</label>
          <input
            type="text"
            value={userName}
            readOnly
            className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-medium">Your Email:</label>
          <input
            type="email"
            value={userEmail}
            readOnly
            className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-medium">Friend's Name:</label>
          <input
            type="text"
            value={friendName}
            onChange={(e) => setFriendName(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium">Friend's Email:</label>
          <input
            type="email"
            value={friendEmail}
            onChange={(e) => setFriendEmail(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium">Your Referral Code:</label>
          <input
            type="text"
            value={referralCode}
            readOnly
            className="w-full p-2 border border-gray-300 rounded-md bg-gray-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-400 text-white py-2 px-4 rounded-md hover:bg-purple-600 transition"
        >
          {isLoading ? "Sending..." : "Send Referral"}
        </button>
      </form>
    </div>
  );
};

export default ReferAFriendForm;
