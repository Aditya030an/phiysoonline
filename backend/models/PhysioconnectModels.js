import mongoose from "mongoose";

const physioconnectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/, // 10-digit mobile number
    },
    email: {
      type: String,
      required: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, // basic email format
    },
    degree: {
      type: String,
      required: true,
    },
    specializations: {
      type: [String],
      required: true,
      default: [],
    },
    serviceType: {
      type: String,
      required: true,
    },
  },
  { minimize: false }
);

const physioconnectModel = mongoose.model("physioconnect", physioconnectSchema);

export default physioconnectModel;
