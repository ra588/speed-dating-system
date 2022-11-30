const express = require('express');
const meetingSchema = require('../../API/modules/Meeting')
const router = express.Router();

// Fetches all meetings
router.route("").get((req, res) => {
    meetingSchema.find(function(err, meeting) {
        if (err) {
            res.send(err);
        }
        res.json(meeting)
    })
})

// Fetches specified meeting from specified id
router.route("/:id").get((req, res) => {
    meetingSchema.findById(function(err, meeting) {
        if (err) {
            res.send(err);
        }
        res.json(meeting);
    });
})

// Creates a new meeting
router.route("").post(function(req, res) {
    var newMeeting = new meetingSchema();
    var data = req.body;

    meetingSchema.findById( function(err, meeting) {
        if (err) {
            res.send(err);
        }
        if (meeting === null) {
            newMeeting.User1 = data.User1;
            newMeeting.User2 = data.User2;
            newMeeting.Table = data.Table;
            newMeeting.User1Results = data.User1Results;
            newMeeting.User2Results = data.User2Results;

            newMeeting.save(function (err) {
                if (err) {
                    res.send(err);
                }
            })
            res.json(newMeeting);
        } else {
            res.send({"message" : "meeting id already exists"})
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
            res.send({"error" : "meeting not found"});
        }
        res.json(meeting);
    });
})

// Deletes meeting with specified id
router.route("/:id").delete(function(req, res) {
    meetingSchema.findByIdAndDelete(function(err, meeting) {
        if (err) {
            res.send(err);
        }
        res.json({"message" : "meeting deleted"})
    })
})

module.exports = router;