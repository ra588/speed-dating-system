import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for profile
 * @author anton byström
 */

var profileSchema = new Schema({
    UserName: {type: String, required: true},
    Name: String,
    Sex: String, // man or woman
    Password: {type: String, required: true},
    Organizer: {type: Boolean, required: true},
    Picture: String, // store link to file server for images
    PhoneNumber: Number,
    Description: String,
    Interests: [String],
    Events: [{type: _Schema.Types.ObjectId, ref: 'Event'}]
})

export default model('Profile', profileSchema);