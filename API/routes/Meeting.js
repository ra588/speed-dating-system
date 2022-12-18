import { Router } from 'express';
import meetingSchema from '../modules/Meeting.js';
const router = Router();

/**
 * routes for handing meetings
 * @author anton byström
 */

// Fetches all meetings
router.route("").get((req, res) => {
    meetingSchema.find(function(err, meeting) {
        if (err) {
            return res.status(404).send(err);
        }
        return res.status(200).json(meeting)
    })
})

// Fetches specified meeting from specified id
router.route("/:id").get((req, res) => {
    meetingSchema.findById(req.params.id, function(err, meeting) {
        if (err) {
            return res.status(404).send(err);
        }
        return res.status(200).json(meeting);
    });
})

// Creates a new meeting
router.route("").post(function(req, res) {
    var newMeeting = new meetingSchema();
    var data = req.body;

    if (data.User1 === "" || data.User2 === "") {
        return res.status(404).send({"message" : "users are required"});
    }
    meetingSchema.findOne({_id:req.params.id}, function(err, meeting) {
        if (err) {
            return res.status(404).send(err);
        }
        if (meeting === null) {
            if (data.User1 === "" || data.User2 === "") {
                return res.status(404).send({"message" : "users are required"});
            }
            newMeeting.User1 = data.User1;
            newMeeting.User2 = data.User2;
            newMeeting.Table = data.Table;
            newMeeting.User1Results = data.User1Results;
            newMeeting.User2Results = data.User2Results;

            newMeeting.save(function (err) {
                if (err) {
                    return res.status(400).send(err);
                }
            })
            return res.status(201).json(newMeeting);
        } else {
            return res.status(404).send({"message" : "meeting id already exists"})
        }
    })
})

// Updates existing meeting with specified id
router.route("/:id").put(function(req, res) {
    const data = req.body;

    meetingSchema.findByIdAndUpdate(req.params.id, {
        $set: { User1: data.User1,
            User2: data.User2,
            Table: data.Table,
            User1Results: data.User1Results,
            User2Results: data.User2Results}
    }, function(err, meeting) {
        if (err) {
            return res.status(404).send({"error" : "meeting not found"});
        }
        return res.status(200).json(meeting);
    });
})

// Deletes meeting with specified id
router.route("/:id").delete(function(req, res) {
    meetingSchema.findByIdAndDelete(req.params.id, function(err, meeting) {
        if (err || profile === null) {
            return res.status(404).send({"error" : err});
        }
        return res.status(200).json({"message" : meeting + " deleted"})
    })
})

export default router;