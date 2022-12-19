import { Router } from 'express';
import resultsSchema from '../modules/Date-results.js';
const router = Router();

/**
 * routes for handing date-results
 * @author anton byström
 */

// Fetches all Date-results
router.route("").get((req, res) => {
    resultsSchema.find(function(err, results) {
        if (err) {
            return res.status(404).send(err);
        }
        return res.status(200).json(results)
    })
})

// Fetches Date-results for user with specified id
router.route("/:id").get((req, res) => {
    resultsSchema.findById(req.params.id, function(err, results) {
        if (err) {
            return res.status(404).send(err);
        }
        return res.status(200).json(results);
    });
})

// Creates a data-result
router.route("").post(function(req, res) {
    var newResults = new resultsSchema();
    var data = req.body;

    resultsSchema.findOne({_id:req.params.id}, function(err, results) {
        if (err) {
            return res.status(404).send(err);
        }
        if (results === null) {
            if (data.User === "") {
                return res.status(404).send({"message" : "user are required"});
            }
            newResults.user = data.user;
            newResults.shareDetails = data.shareDetails;
            newResults.disinterests = data.disinterests;
            newResults.description = data.description;

            newResults.save(function (err) {
                if (err) {
                    return res.status(400).send(err);
                }
            })
            return res.status(201).json(newResults);
        } else {
            return res.status(404).send({"message" : "results id already exists"})
        }
    })
})

// Updates information for user with specified id
router.route("/:id").put(function(req, res) {
    const data = req.body;

    resultsSchema.findByIdAndUpdate({
        $set: { 
            user1: data.user1,
            user2: data.user2,
            table: data.table,
            user1Results: data.user1Results,
            user2Results: data.user2Results}
    }, function(err, results) {
        if (err) {
            return res.status(404).send({"error" : "results not found"});
        }
        return res.status(200).json(results);
    });
})

// Deletes user with specified id
router.route("/:id").delete(function(req, res) {
    resultsSchema.findByIdAndDelete(req.params.id, function(err, results) {
        if (err || profile === null) {
            return res.status(405).send({"error" : err});
        }
        return res.status(200).json({"message" : results + " deleted"})
    })
})

export default router;