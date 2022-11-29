import { Router } from 'express';
import profileSchema from '../modules/Profile';
const router = Router();

router.route("").get((req, res) => {
    profileSchema.find(function(err, profile) {
        if (err) {
            res.send(err);
        }
        res.json(profile)
    })
})

router.route("/:id").get((req, res) => {
    profileSchema.findById(function(err, profile) {
        if (err) {
            res.send(err);
        }
        res.json(profile);
    });
})

router.route("/:id").post(function(req, res) {
    var newProfile = new profileSchema();
    var data = req.body;

    profileSchema.findById( async function(err, profile) {
        if (err) {
            res.send(err);
        }
        if (profile === null) {
            newProfile.Name = data.Name;
            newProfile.Organizer = data.Organizer;
            newProfile.Picture = data.Picture;
            newProfile.PhoneNumber = data.PhoneNumber;
            newProfile.Description = data.Description;
            newProfile.Interests = data.Interests;
            newProfile.Events = data.Events;

            await newProfile.save(function(err) {
                if (err) {
                    res.send(err);
                }
            })
            res.json(newProfile);
        } else {
            res.send({"message" : "Profile id already exists"})
        }
    })
})

router.route("/:id").put(function(req, res) {
    const data = req.body;

    profileSchema.findByIdAndUpdate({
        $set: { Name: data.Name},
        $set: { Organizer: data.Organizer},
        $set: { Picture: data.Picture},
        $set: { PhoneNumber: data.PhoneNumber},
        $set: { Description: data.Description},
        $set: { Interests: data.Interests},
        $set: { Events: data.Events}
    }, function(err, profile) {
        if (err) {
            res.send({"error" : "profile not found"});
        }
        res.json(profile);
    });
})

router.route("/:id").delete(function(req, res) {
    profileSchema.findByIdAndDelete(function(err, profile) {
        if (err) {
            res.send(err);
        }
        res.json({"message" : "Profile deleted"})
    })
})