const express = require('express');
const eventSchema = require('../../API/modules/Event')
const router = express.Router();

// Fetches all events
router.route("").get((req, res) => {
    eventSchema.find(function(err, event) {
        if (err) {
            res.send(err);
        }
        res.json(event)
    })
})

// Fetches route with specified id
router.route("/:id").get((req, res) => {
    eventSchema.findById(function(err, event) {
        if (err) {
            res.send(err);
        }
        res.json(event);
    });
})

// Creates a new event
router.route("").post(function(req, res) {
    var newEvent = new eventSchema();
    var data = req.body;

    eventSchema.findById( function(err, event) {
        if (err) {
            res.send(err);
        }
        if (event === null) {
            newEvent.Location = data.Location;
            newEvent.Map = data.Map;
            newEvent.Date = data.Date;
            newEvent.Participants = data.Participants;
            newEvent.Meetings = data.Meetings;

            newEvent.save(function (err) {
                if (err) {
                    res.send(err);
                }
            })
            res.json(newEvent);
        } else {
            res.send({"message" : "event id already exists"})
        }
    })
})

// Updates a existing event
router.route("/:id").put(function(req, res) {
    const data = req.body;

    eventSchema.findByIdAndUpdate({
        $set: { Location: data.Location},
        $set: { Map: data.Map},
        $set: { Date: data.Date},
        $set: { Participants: data.Participants},
        $set: { Meetings: data.Meetings}
    }, function(err, event) {
        if (err) {
            res.send({"error" : "event not found"});
        }
        res.json(event);
    });
})

// Deletes a existing event
router.route("/:id").delete(function(req, res) {
    eventSchema.findByIdAndDelete(function(err, event) {
        if (err) {
            res.send(err);
        }
        res.json({"message" : "event deleted"})
    })
})

module.exports = router;