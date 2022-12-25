import { Router } from "express";
import resultsSchema from "../modules/Date-results.js";
const router = Router();

/**
 * routes for handing date-results
 * @author anton byström
 */

// Fetches all Date-results
router.route("").get((req, res) => {
  resultsSchema.find()
  .populate('user')
  .exec(function(err, results) {
    if (err) {
      return res.status(404).send(err);
    }
    return res.status(200).json(results);
  });
});

// Fetches Date-results for user with specified id
router.route("/:id").get((req, res) => {
  resultsSchema
    .findById(req.params.id)
    .populate("user")
    .exec(function(err, results) {
      if (err) {
        return res.status(404).send(err);
      }
      return res.status(200).json(results);
    });
});

// Creates a data-result
router.route("").post(function(req, res) {
  var newResults = new resultsSchema();
  var data = req.body.body;

  resultsSchema.findOne({ _id: req.params.id }, function(err, results) {
    if (err) {
      return res.status(404).send(err);
    }
    if (results === null) {
      if (data.user === null) {
        return res.status(404).send({ message: "user are required" });
      }
      newResults.user = data.user._id;
      newResults.shareDetails = data.shareDetails;
      newResults.disinterests = data.disinterests;
      newResults.description = data.description;

      newResults.save(function(err) {
        if (err) {
          return res.status(400).send(err);
        }
      });
      return res.status(201).json(newResults);
    } else {
      return res.status(404).send({ message: "results id already exists" });
    }
  });
});

// Updates information for user with specified id
router.route("/:id").put(function(req, res) {
  const data = req.body.body;
  console.log(req.params.id)
  console.log(data)

  resultsSchema.findByIdAndUpdate(req.params.id,
    {
      $set: {
        user: data.user._id,
        shareDetails: data.shareDetails,
        disinterests: data.disinterests,
        description: data.description,
      },
    },
    function(err, results) {
      if (err) {
        return res.status(404).send({ error: "results not found" });
      }
      return res.status(200).json(results);
    }
  );
});

// Deletes user with specified id
router.route("/:id").delete(function(req, res) {
  resultsSchema.findByIdAndDelete(req.params.id, function(err, results) {
    if (err || profile === null) {
      return res.status(405).send({ error: err });
    }
    return res.status(200).json({ message: results + " deleted" });
  });
});

export default router;
