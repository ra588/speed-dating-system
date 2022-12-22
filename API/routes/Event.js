import { Router } from 'express';
import eventSchema from '../modules/Event.js';
import profileSchema from '../modules/Profile.js';
const router = Router();

/**
 * routes for handing events
 * @author anton byström
 */

// Fetches all events
router.route("").get((req, res) => {
  eventSchema.find().lean()
      .populate('participants')
      .populate({
        path: 'meetings',
        populate: [
          {
            path: 'user1',
            model: 'Profile'
          },
          {
            path: 'user2',
            model: 'Profile'
          }
        ]
      })
      .exec((err, events) => {
        if (err) {
          return res.status(404).send(err);
        }
        events.forEach(event => {
          event.meetings.forEach(meeting => {
            meeting.user1 = {_id: meeting.user1._id, userName: meeting.user1.userName};
            meeting.user2 = {_id: meeting.user2._id, userName: meeting.user2.userName};
          });
        });
        return res.status(200).json(events);
      });
});


// Fetches route with specified id
router.route("/:id").get((req, res) => {
  eventSchema.findById(req.params.id, function(err, event) {
    if (err) {
      return res.status(404).send(err);
    }
    return res.status(200).json(event);
  });
})

router.route("/personalEvent/:id").get((req, res) => {
  const userId = req.params.id;
  console.log(userId)

  eventSchema.find({ participants: userId }).lean()
      .populate('participants')
      .populate({
        path: 'meetings',
        populate: [
          {
            path: 'user1',
            model: 'Profile'
          },
          {
            path: 'user2',
            model: 'Profile'
          }
        ]
      })
      .exec((err, events) => {
        if (err) {
          return res.status(404).send(err);
        }
        events.forEach(event => {
          event.meetings.forEach(meeting => {
            meeting.user1 = {_id: meeting.user1._id, userName: meeting.user1.userName};
            meeting.user2 = {_id: meeting.user2._id, userName: meeting.user2.userName};
          });
        });
        console.log(events)
        return res.status(200).json(events);
      });
});

// Creates a new event
router.route("").post(function(req, res) {
  var newEvent = new eventSchema();
  var data = req.body;

  eventSchema.findOne({ _id: req.params.id }, function(err, event) {
    if (err) {
      return res.status(404).send(err);
    }
    if (event === null) {
      newEvent.location = data.Location;
      newEvent.map = data.map;
      newEvent.date = data.date;
      newEvent.participants = data.participants;
      newEvent.meetings = data.meetings;
      newEvent.tables = date.tables;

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
      location: data.location,
      map: data.map,
      date: data.date,
      participants: data.participants,
      meetings: data.meetings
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
