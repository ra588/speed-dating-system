const express = require('express');
const resultsSchema = require('../../API/modules/Date-results')
const router = express.Router();

// Fetches all Date-results
router.route("").get((req, res) => {
    resultsSchema.find(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json(results)
    })
})

// Fetches Date-results for user with specified id
router.route("/:id").get((req, res) => {
    resultsSchema.findById(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json(results);
    });
})

// Creates a data-result
router.route("").post(function(req, res) {
    var newResults = new resultsSchema();
    var data = req.body;

    resultsSchema.findById( function(err, results) {
        if (err) {
            res.send(err);
        }
        if (results === null) {
            newResults.User = data.User;
            newResults.ShareDetails = data.ShareDetails;
            newResults.Disinterests = data.Disinterests;
            newResults.Description = data.Description;

            newResults.save(function (err) {
                if (err) {
                    res.send(err);
                }
            })
            res.json(newResults);
        } else {
            res.send({"message" : "results id already exists"})
        }
    })
})

// Updates information for user with specified id
router.route("/:id").put(function(req, res) {
    const data = req.body;

    resultsSchema.findByIdAndUpdate({
        $set: { User1: data.User1},
        $set: { User2: data.User2},
        $set: { Table: data.Table},
        $set: { User1Results: data.User1Results},
        $set: { User2Results: data.User2Results}
    }, function(err, results) {
        if (err) {
            res.send({"error" : "results not found"});
        }
        res.json(results);
    });
})

// Deletes user with specified id
router.route("/:id").delete(function(req, res) {
    resultsSchema.findByIdAndDelete(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json({"message" : "results deleted"})
    })
})

module.exports = router;