import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

var profileSchema = new Schema({
    UserName: {type: String, required: true},
    Name: String,
    Sex: String,
    Password: {type: String, required: true},
    Organizer: {type: Boolean, required: true},
    Picture: String,
    PhoneNumber: Number,
    Description: String,
    Interests: [String],
    Events: [{type: _Schema.Types.ObjectId, ref: 'Event'}]
})

export default model('Profile', profileSchema);