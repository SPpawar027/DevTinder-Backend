const { isValidObjectId } = require("mongoose");
const ConnectionModal = require("../modals/Connection");
const Users = require("../modals/Users");

const connectionRequest = async (req, res) => {
  try {
    const { toUserId } = req.params;
    const fromUserId = req.user._id.toString();
    console.log("🚀 ~ connectionRequest ~ fromUserId:", fromUserId)
    console.log("🚀 ~ connectionRequest ~ toUserId:", typeof toUserId, toUserId)

    if (!toUserId) {
      res.status(400).json({ error: "toUserId is required" });
      return;
    }

    if (!fromUserId) {
      res.status(400).json({ error: "fromUserId is required" });
      return;
    }

    if (typeof toUserId !== "string" || typeof fromUserId !== "string") {
      res.status(400).json({ error: "toUserId and fromUserId must be strings" });
      return;
    }
    if (toUserId === fromUserId) {
      res.status(400).json({ error: "You cannot send a connection request to yourself" });
      return;
    }
    const toUserExists = await Users.findOne({ _id: toUserId });
    console.log("🚀 ~ connectionRequest ~ toUserExists:", toUserExists)
    if (!toUserExists) {
      res.status(404).json({ error: "The user you are trying to connect with does not exist" });
      return;
    }
    const existingConnection = await ConnectionModal.findOne({
      $or: [
        { fromUserId, toUserId },
        { fromUserId: toUserId, toUserId: fromUserId }
      ]
    });


    if (existingConnection) {
      throw new Error("Connection request already exists");
    }

    const status = req.path.includes("interested")
      ? "pending"
      : req.path.includes("ignore")
        ? "ignored"
        : false;
    if (!status) {
      res.status(400).json({ error: "Invalid request path" });
      return;
    }
    // Create a new connection request
    const connection = new ConnectionModal({
      fromUserId,
      toUserId,
      status: status,
    });

    await connection.save();
    const message = status === "ignored"
      ? `${req.user.firstName} request ignored successfully ${toUserExists.firstName}`
      : `${req.user.firstName} request sent successfully to ${toUserExists.firstName}`;
    res.status(200).json({ message: message, connection });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateConnectionStatus = async (req, res) => {
  try {
    const { toUserId } = req.params;
    const fromUserId = req.user._id.toString();
    if(!isValidObjectId(toUserId) || !isValidObjectId(fromUserId)) {
      res.status(400).json({ error: "Invalid user ID" });
      return;
    }
    if(toUserId === fromUserId) {
      res.status(400).json({ error: "You cannot update the status of your own request" });
      return;
    }
    if (!req.path.includes("accept") && !req.path.includes("reject")) {
      res.status(400).json({ error: "Invalid request path" });
      return;
    }

    console.log("🚀 ~ updateConnectionStatus ~ req.path:", req.path)
    const status = req.path.includes("accept")
      ? "accepted"
      : req.path.includes("reject")
        ? "rejected"
        : "";

        if (!toUserId) {
          res.status(400).json({ error: "toUserId is required" });
          return;
        }
        
        console.log("🚀 ~ updateConnectionStatus ~ fromUserId:", fromUserId)
        console.log("🚀 ~ updateConnectionStatus ~ toUserId:", toUserId)
    if (!fromUserId) {
      res.status(400).json({ error: "fromUserId is required" });
      return;
    }

    // Find the existing connection request
    // const existingConnection = await ConnectionModal.findOne({
    //   $or: [
    //     { fromUserId: fromUserId, toUserId: toUserId , status : "pending"},
    //     { fromUserId: toUserId, toUserId: fromUserId  , status : "pending"}
    //   ]
    // });
     const existingConnection = await ConnectionModal.findOne({
      fromUserId: toUserId,
      toUserId: fromUserId,
      status: "pending"
    });
    if(fromUserId === existingConnection?.fromUserId.toString() && status === "accepted") {
      res.status(400).json({ error: "You cannot accept your own request" });
      return;
    }
    if(toUserId === existingConnection?.toUserId.toString() && status === "rejected") {
      res.status(400).json({ error: "You cannot reject your own request" });
      return;
    }

    if (!existingConnection) {
      res.status(404).json({ error: "Connection request not found" });
      return;
    }
    if (existingConnection.status === "accepted" && status === "accepted") {
      res.status(400).json({ error: "Connection request is already accepted" });
      return;
    }
    if (existingConnection.status === "rejected" && status === "rejected") {
      res.status(400).json({ error: "Connection request is already rejected" });
      return;
    }
    if (existingConnection.status === "ignored") {
      res.status(400).json({ error: "you cannot change the status of an ignored request" });
      return;
    }
    if (existingConnection.status === "accepted" && status === "rejected") {
      res.status(400).json({ error: "you cannot reject an already accepted request" });
      return;
    }
    if (existingConnection.status === "rejected" && status === "accepted") {
      res.status(400).json({ error: "you cannot accept an already rejected request" });
      return;
    }

    // Update the status of the existing connection request
    existingConnection.status = status;
    await existingConnection.save();

    const message = status === "accepted"
      ? `${req.user.firstName}  accepted request successfully `
      : status === "rejected"
        ? `${req.user.firstName}  rejected request successfully`
        : `${req.user.firstName} request updated successfully`;

    res.status(200).json({ message: message });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getRequestList = async (req, res) => {
  try {
    const userId = req.user._id;
    const query = req.path.includes("/friends") ? { $or: [{ toUserId: userId, status: "accepted" }, { fromUserId: userId, status: "accepted" }] }
      : { toUserId: userId, status: "pending" };
    const connections = await ConnectionModal.find(query).populate("fromUserId", "firstName lastName email skills");
    res.status(200).json({ message: "Connection request list fetched successfully", connections });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  connectionRequest,
  getRequestList,
  updateConnectionStatus
};
