import { Router } from "express";
import { getSocket } from "../Socket/socket.js";
import eventSchema from "../modules/Event.js";
const router = Router();

let socketArray = {};
router
  .route("")
  // Get a socket-number
  .get((req, res) => {
    let socketNumber = Math.floor(Math.random() * 9000) + 1000;
    socketArray[socketNumber] = { name: "placeholder" };
    res.status(201).json({ socket: socketNumber });
  });
router
  .route("/:socket")
  // Get a socket
  .get((req, res) => {
    if (socketArray[req.params.socket] != null) {
      eventSchema.findOneAndUpdate(
        { _id: req.body.eventID },
        { socket: req.params.socket },
        (err, event) => {
          if (err) return res.status(404).send(err);
          const socket = getSocket(req.params.socket, event._id);
          socketArray[req.params.socket] = socket;
          res.status(200).json({ socket: req.params.socket });
        }
      );
    }
  })
  // Delete a socket
  .delete((req, res) => {
    if (socketArray[req.params.socket] == null)
      return res.status(404).send({ err: "No such socket" });
    socketArray[req.params.socket].close();
    socketArray.splice(req.params.socket, 1);
    res.status(200).json({ socket: req.params.socket });
  });

export default router;
