import { Router } from 'express';
import resultsSchema from '../modules/Date-results';
const router = Router();

router.route("").get((req, res) => {
    resultsSchema.find(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json(results)
    })
})

router.route("/:id").get((req, res) => {
    resultsSchema.findById(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json(results);
    });
})

router.route("/:id").post(function(req, res) {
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

router.route("/:id").delete(function(req, res) {
    resultsSchema.findByIdAndDelete(function(err, results) {
        if (err) {
            res.send(err);
        }
        res.json({"message" : "results deleted"})
    })
})