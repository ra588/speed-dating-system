import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for profile
 * @author anton byström
 */

var profileSchema = new Schema({
    UserName: {type: String, required: true},
    Name: String,
    Password: {type: String, required: true},
    Organizer: {type: Boolean, required: true},
    Picture: String,
    PhoneNumber: Number,
    Description: String,
    Interests: [String],
    Events: [{type: _Schema.Types.ObjectId, ref: 'Event'}]
})

export default model('Profile', profileSchema);