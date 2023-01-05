import { Router } from "express";
import meetingSchema from "../modules/Meeting.js";
const router = Router();

/**
 * routes for handing meetings
 * @author anton byström
 */

// Fetches all meetings
router.route("").get((req, res) => {
  meetingSchema
    .find()
    .populate("user1")
    .populate("user2")
    .populate("user1Results")
    .populate("user2Results")
    .exec(function (err, meeting) {
      if (err) {
        return res.status(404).send(err);
      }
      return res.status(200).json(meeting);
    });
});

// Fetches specified meeting from specified id
router.route("/:id").get(async (req, res) => {
  meetingSchema
    .findById(req.params.id)
    .populate("user1")
    .populate("user2")
    .populate("user1Results")
    .populate("user2Results")
    .exec((err, meeting) => {
      if (err) {
        return res.status(404).send(err);
      }
      return res.status(200).json(meeting);
    });
});

// Creates a new meeting
router.route("").post(function (req, res) {
  var newMeeting = new meetingSchema();
  var data = req.body.body;

  if (data.User1 === "" || data.User2 === "") {
    return res.status(404).send({ message: "users are required" });
  }
  meetingSchema.findOne({ _id: req.params.id }, function (err, meeting) {
    if (err) {
      return res.status(404).send(err);
    }
    if (meeting === null) {
      if (data.User1 === "" || data.User2 === "") {
        return res.status(404).send({ message: "users are required" });
      }
      newMeeting.user1 = data.user1;
      newMeeting.user2 = data.user2;
      newMeeting.table = data.table;
      newMeeting.user1Results = data.user1Results;
      newMeeting.user2Results = data.user2Results;
      newMeeting.meetingNumber = data.meetingNumber;

      newMeeting.save(function (err) {
        if (err) {
          return res.status(400).send(err);
        }
      });
      return res.status(201).json(newMeeting);
    } else {
      return res.status(404).send({ message: "meeting id already exists" });
    }
  });
});

// Updates existing meeting with specified id
router.route("/:id").put(function (req, res) {
  const data = req.body.body;

  meetingSchema.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        user1: data.user1,
        user2: data.user2,
        table: data.table,
        user1Results: data.user1Results,
        user2Results: data.user2Results,
        meetingNumber: data.meetingNumber
      },
    },
    function (err, meeting) {
      if (err) {
        return res.status(404).send({ error: "meeting not found" });
      }
      return res.status(200).json(meeting);
    }
  );
});

// Deletes meeting with specified id
router.route("/:id").delete(function (req, res) {
  meetingSchema.findByIdAndDelete(req.params.id, function (err, meeting) {
    if (err || profile === null) {
      return res.status(404).send({ error: err });
    }
    return res.status(200).json({ message: meeting + " deleted" });
  });
});

export default router;
