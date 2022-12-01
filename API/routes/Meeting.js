import { Router } from 'express';
import meetingSchema from '../modules/Meeting.js';
const router = Router();

// Fetches all meetings
router.route("").get((req, res) => {
    meetingSchema.find(function(err, meeting) {
        if (err) {
            res.status(404).send(err);
        }
        res.status(200).json(meeting)
    })
})

// Fetches specified meeting from specified id
router.route("/:id").get((req, res) => {
    meetingSchema.findById(function(err, meeting) {
        if (err) {
            res.status(404).send(err);
        }
        res.status(200).json(meeting);
    });
})

// Creates a new meeting
router.route("").post(function(req, res) {
    var newMeeting = new meetingSchema();
    var data = req.body;

    meetingSchema.findById( function(err, meeting) {
        if (err) {
            res.status(404).send(err);
        }
        if (meeting === null) {
            newMeeting.User1 = data.User1;
            newMeeting.User2 = data.User2;
            newMeeting.Table = data.Table;
            newMeeting.User1Results = data.User1Results;
            newMeeting.User2Results = data.User2Results;

            newMeeting.save(function (err) {
                if (err) {
                    res.status(400).send(err);
                }
            })
            res.status(201).json(newMeeting);
        } else {
            res.status(404).send({"message" : "meeting id already exists"})
        }
    })
})

// Updates existing meeting with specified id
router.route("/:id").put(function(req, res) {
    const data = req.body;

    meetingSchema.findByIdAndUpdate({
        $set: { User1: data.User1},
        $set: { User2: data.User2},
        $set: { Table: data.Table},
        $set: { User1Results: data.User1Results},
        $set: { User2Results: data.User2Results}
    }, function(err, meeting) {
        if (err) {
            res.status(404).send({"error" : "meeting not found"});
        }
        res.status(200).json(meeting);
    });
})

// Deletes meeting with specified id
router.route("/:id").delete(function(req, res) {
    meetingSchema.findByIdAndDelete(function(err, meeting) {
        if (err) {
            res.status(404).send(err);
        }
        res.status(200).json({"message" : "meeting deleted"})
    })
})

export default router;