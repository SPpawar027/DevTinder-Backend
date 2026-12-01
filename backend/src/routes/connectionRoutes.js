const express = require("express");
const useAuth = require("../middleware/useAuth");
const { connectionRequest, getRequestList, updateConnectionStatus } = require("../controller/connectionController");
const connectionRouter = express.Router();

// connection request route
connectionRouter.post("/interested/:toUserId", useAuth, connectionRequest);

// ignore connection request route
connectionRouter.post("/ignore/:toUserId", useAuth, connectionRequest);

// reject connection request route
connectionRouter.patch("/reject/:toUserId", useAuth, updateConnectionStatus);

// accept connection request route
connectionRouter.patch("/accept/:toUserId", useAuth, updateConnectionStatus);

// get request list
connectionRouter.get("/request-list", useAuth, getRequestList);

// get friends list
connectionRouter.get("/friends", useAuth, getRequestList);

module.exports = connectionRouter;
