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

router.route("/:id").post(function(req, res) {
    var newProfile = new profileSchema();
    var data = req.body;

    profileSchema.findOne({_id: data._id}, async function(err, profile) {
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