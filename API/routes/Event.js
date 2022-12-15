import { Router } from 'express';
import eventSchema from '../modules/Event.js';
import tableSchema from '../modules/Tables.js';
const router = Router();

/**
 * routes for handing events
 * @author anton byström
 */

// Fetches all events
router.route("").get((req, res) => {
  eventSchema.find(function(err, event) {
    if (err) {
      return res.status(404).send(err);
    }
    return res.status(200).json(event)
  })
})

// Fetches route with specified id
router.route("/:id").get((req, res) => {
  eventSchema.findById(req.params.id, function(err, event) {
    if (err) {
      return res.status(404).send(err);
    }
    return res.status(200).json(event);
  });
})

// Creates a new event
router.route("").post(function(req, res) {
  var newEvent = new eventSchema();
  var data = req.body;

  eventSchema.findOne({ _id: req.params.id }, function(err, event) {
    if (err) {
      return res.status(404).send(err);
    }
    if (event === null) {
      const tables = new tableSchema();
      newEvent.Location = data.Location;
      newEvent.Map = data.Map;
      newEvent.Date = data.Date;
      newEvent.Participants = data.Participants;
      newEvent.Meetings = data.Meetings;

      tables.size = data.tables.size;
      tables.width = data.tables.width;
      tables.height = data.tables.height;
      tables.tableList = data.tables.tableList;

      tables.save((err) => {
        if (err) {
          return res.status(400).send(err);
        }
      })

      newEvent.save(function(err) {
        if (err) {
          return res.status(400).send(err);
        }
      })
      return res.status(201).json(newEvent);
    } else {
      return res.status(404).send({ "message": "event id already exists" })
    }
  })
})

// Updates a existing event
router.route("/:id").put(function(req, res) {
  const data = req.body;

  eventSchema.findByIdAndUpdate(req.params.id, {
    $set: {
      Location: data.Location,
      Map: data.Map,
      Date: data.Date,
      Participants: data.Participants,
      Meetings: data.Meetings
    }
  }, function(err, event) {
    if (err) {
      return res.status(404).send({ "error": "event not found" });
    }
    return res.status(200).json(event);
  });
})

// Deletes a existing event
router.route("/:id").delete(function(req, res) {
  eventSchema.findByIdAndDelete(req.params.id, function(err, event) {
    if (err || profile === null) {
      return res.status(405).send({ "error": err });
    }
    return res.status(200).json({ "message": event + " deleted" })
  })
})

export default router;
