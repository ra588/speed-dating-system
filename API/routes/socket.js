import { Router } from "express";
import { getSocket } from "../Socket/socket.js";
import eventSchema from "../modules/Event.js";
const router = Router();

let socketArray = {};
router.route("").get((req, res) => {
  let socketNumber = Math.floor(Math.random() * 9000) + 1000;
  socketArray[socketNumber] = { name: "placeholder" };
  res.status(201).json({ socket: socketNumber });
});
router
  .route("/:socket")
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
  .delete((req, res) => {
    let index = socketArray.find(req.params.socket);
    if (index > 0) {
      socketArray.splice(index, 1);
      res.status(200).json({ socket: req.params.socket });
    } else {
      res.status(404).json({ err: "No such socket" });
    }
  });

export default router;
