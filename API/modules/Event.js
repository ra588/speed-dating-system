import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

var eventSchema = new Schema({
    Location: {type: String, required: true},
    Map: String,
    Date: Date,
    Participants: [{type: _Schema.Types.ObjectId, ref: 'Profile'}],
    Meetings: [{type: _Schema.Types.ObjectId, ref: 'Meeting'}]
})

export default model('Event', eventSchema)