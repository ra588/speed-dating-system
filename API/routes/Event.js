import { Router } from 'express';
import eventSchema from '../modules/Event.js';
const router = Router();

// Fetches all events
router.route("").get((req, res) => {
    eventSchema.find(function(err, event) {
        if (err) {
            res.status(404).send(err);
        }
        res.status(200).json(event)
    })
})

// Fetches route with specified id
router.route("/:id").get((req, res) => {
    eventSchema.findById(function(err, event) {
        if (err) {
            res.status(404).send(err);
        }
        res.status(200).json(event);
    });
})

// Creates a new event
router.route("").post(function(req, res) {
    var newEvent = new eventSchema();
    var data = req.body;

    eventSchema.findById( function(err, event) {
        if (err) {
            res.status(404).send(err);
        }
        if (event === null) {
            newEvent.Location = data.Location;
            newEvent.Map = data.Map;
            newEvent.Date = data.Date;
            newEvent.Participants = data.Participants;
            newEvent.Meetings = data.Meetings;

            newEvent.save(function (err) {
                if (err) {
                    res.status(400).send(err);
                }
            })
            res.status(201).json(newEvent);
        } else {
            res.status(404).send({"message" : "event id already exists"})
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
            res.status(404).send({"error" : "event not found"});
        }
        res.status(200).json(event);
    });
})

// Deletes a existing event
router.route("/:id").delete(function(req, res) {
    eventSchema.findByIdAndDelete(function(err, event) {
        if (err) {
            res.status(405).send(err);
        }
        res.status(200).json({"message" : "event deleted"})
    })
})

export default router;