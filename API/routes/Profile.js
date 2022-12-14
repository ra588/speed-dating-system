import { Router } from 'express';
import profileSchema from '../modules/Profile.js';
const router = Router();

/**
 * routes for handing profiles
 * @author anton byström
 */

// Fetches all profiles
router.route("").get((req, res) => {
    profileSchema.find(function(err, profile) {
        if (err) {
            return res.status(404).json(err);
        }
        return res.status(200).json(profile)
    })
})

// Fetches profile with specified id
router.route("/:id").get((req, res) => {
    profileSchema.findById(req.params.id, function(err, profile) {

        if (err) {
            return res.status(404).json(err);
        }
        return res.status(200).json(profile);
    });
})

// Creates a new profile
router.route("").post(function(req, res) {
    var newProfile = new profileSchema();
    var data = req.body;

    profileSchema.findOne({UserName: data.UserName}, function(err, profile) {
        if (err) {
            return res.status(404).json(err);
        }
        if (profile === null) {
            newProfile.UserName = data.UserName;
            newProfile.Name = data.Name;
            newProfile.Password = data.Password;
            newProfile.Organizer = data.Organizer;
            newProfile.Picture = data.Picture;
            newProfile.PhoneNumber = data.PhoneNumber;
            newProfile.Description = data.Description;
            newProfile.Interests = data.Interests;
            newProfile.Events = data.Events;

            newProfile.save(function (err) {
                if (err) {
                    return res.status(400).json(err);
                }
            })
            return res.status(201).json(newProfile);
        } else {
            return res.status(404).json({"message" : "Profile already exists"})
        }
    })
})

// Updates profile of specified profile
router.route("/:id").put(function(req, res) {
    const data = req.body;

    profileSchema.findByIdAndUpdate(req.params.id, {
        $set: { Name: data.Name, 
            Password: data.Password,
            Organizer: data.Organizer,
            Picture: data.Picture,
            PhoneNumber: data.PhoneNumber,
            Description: data.Description,
            Interests: data.Interests,
            Events: data.Events}
    }, function(err, profile) {
        if (err) {
            return res.status(404).json({"error" : "profile not found"});
        }
        return res.status(200).json(profile);
    });
})

// Deletes specified profile
router.route("/:id").delete(function(req, res) {
    profileSchema.findByIdAndDelete(req.params.id, function(err, profile) {
        if (err || profile === null) {
            return res.status(404).json({"error" : err});
        }
        return res.status(200).json({"message" : profile + " deleted"})
    })
})

export default router;