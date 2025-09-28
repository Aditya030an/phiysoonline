import referAFriendModel from "../models/referAFriendModels.js";

import { sendReferralEmail } from "../utils/sendEmail.js";

const createReferAFriend = async (req, res) => {
  try {
    const { userEmail, userName, referralCode, friendEmail, friendName } =
      req.body;

      console.log("Received referral data:", req.body);
    if (!referralCode) {
      return res
        .status(400)
        .json({ success: false, message: "Referral code is required" });
    }

    const discountAmount = 10; // Example discount amount, can be customized
    if (!userEmail || !friendEmail) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Sender and receiver emails are required",
        });
    }

    // Save the referral data in the database
    const referAFriend = new referAFriendModel({
      senderEmail:userEmail,
      senderName: userName,
      receiverEmail: friendEmail,
      receiverName: friendName,
      referralCode,
      discountAmount,
    });
    await referAFriend.save();

    const message = `Hello ${friendName},\n\nYou have been referred by ${userName} (${userEmail}). Use the referral code "${referralCode}" to get a discount of ${discountAmount}% on your next purchase.\n\nBest regards,\nYour Referral Team`;
    // Send the referral email to the receiver
    await sendReferralEmail(userEmail , friendEmail, referralCode , message);

    res
      .status(200)
      .json({ success: true, message: "Referral created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export default createReferAFriend;
