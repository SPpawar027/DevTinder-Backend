const mongoose = require("mongoose");

const connectionSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: String,
      ref: "User",
      required: true,
    },
    toUserId: {
      type: String,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ["pending", "accepted", "rejected", "ignored"],
        message: "Status {VALUE} is not valid. Status must be pending, accepted, rejected, or ignored",
      },
    },

  },
  {
    timestamps: true,
  },
);

//compound index to ensure that a user cannot send multiple connection requests to the same user
connectionSchema.index({ fromUserId: 1, toUserId: 1 }, { unique: true });

//pre save hook to check if fromUserId and toUserId are the same


// backend uses Mongoose 9. In this version, middleware doesn’t receive 
// a next callback, so next is undefined and calling it causes the 
// error. The hook now completes automatically when it returns
// ; throwing still rejects the save if the IDs match.
connectionSchema.pre("save", function () {
  if (this.fromUserId === this.toUserId) {
    throw new Error("You cannot send a connection request to yourself");
  }
});

const ConnectionModal = mongoose.model("Connection", connectionSchema);

module.exports = ConnectionModal;
