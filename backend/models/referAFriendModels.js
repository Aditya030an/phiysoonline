import mongoose from "mongoose";

const referFriendSchema = new mongoose.Schema(
  {
    senderEmail: {
      type: String,
      required: true,
    },
    senderName: {
      type: String,
      required: true,
    },
    receiverEmail: {
      type: String,
      required: true,
    },
    receiverName: {
      type: String,
      required: true,
    },
    referralCode: {
      type: String,
      required: true,
    },
    discountAmount: {
      type: Number,
      required: true,
    },
  },
  { minimize: false }
);

const referAFriendModel =
  mongoose.model("referAFriend", referFriendSchema);

export default referAFriendModel;
