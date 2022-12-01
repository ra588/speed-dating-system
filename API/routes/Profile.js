import { Router } from 'express';
import profileSchema from '../modules/Profile.js';
const router = Router();

// Fetches all profiles
router.route("").get((req, res) => {
    profileSchema.find(function(err, profile) {
        if (err) {
            res.status(404).json(err);
        }
        res.status(200).json(profile)
    })
})

// Fetches profile with specified id
router.route("/:id").get((req, res) => {
    profileSchema.findById(function(err, profile) {
        if (err) {
            res.status(404).json(err);
        }
        res.status(200).json(profile);
    });
})

// Creates a new profile
router.route("").post(function(req, res) {
    var newProfile = new profileSchema();
    var data = req.body;

    profileSchema.findOne({UserName: data.UserName}, async function(err, profile) {
        if (err) {
            res.status(404).json(err);
        }
        if (profile === null) {
            newProfile.UserName = data.UserName;
            newProfile.Name = data.Name;
            newProfile.Organizer = data.Organizer;
            newProfile.Picture = data.Picture;
            newProfile.PhoneNumber = data.PhoneNumber;
            newProfile.Description = data.Description;
            newProfile.Interests = data.Interests;
            newProfile.Events = data.Events;

            newProfile.save(function (err) {
                if (err) {
                    res.status(400).json(err);
                }
            })
            res.status(201).json(newProfile);
        } else {
            res.status(404).json({"message" : "Profile id already exists"})
        }
    })
})

// Updates profile of specified profile
router.route("/:id").put(function(req, res) {
    const data = req.body;

    profileSchema.findByIdAndUpdate({
        $set: { Name: data.Name},
        $set: { Password: data.Password},
        $set: { Organizer: data.Organizer},
        $set: { Picture: data.Picture},
        $set: { PhoneNumber: data.PhoneNumber},
        $set: { Description: data.Description},
        $set: { Interests: data.Interests},
        $set: { Events: data.Events}
    }, function(err, profile) {
        if (err) {
            res.status(404).json({"error" : "profile not found"});
        }
        res.status(200).json(profile);
    });
})

// Deletes specified profile
router.route("/:id").delete(function(req, res) {
    profileSchema.findByIdAndDelete(function(err, profile) {
        if (err) {
            res.status(404).json(err);
        }
        res.status(200).json({"message" : "Profile deleted"})
    })
})

export default router;