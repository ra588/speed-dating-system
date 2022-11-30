import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

var profileSchema = new Schema({
    Name: {type: String, required: true},
    Password: {type: String, required: true},
    Organizer: {type: Boolean, required: true},
    Picture: String,
    PhoneNumber: Number,
    Description: String,
    Interests: [String],
    Events: [{type: _Schema.Types.ObjectId, ref: 'Event'}]
})

export default model('Profile', profileSchema);