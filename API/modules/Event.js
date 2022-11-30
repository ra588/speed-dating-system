const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var eventSchema = new Schema({
    Location: {type: String, required: true},
    Map: String,
    Date: Date,
    Participants: [{type: mongoose.Schema.Types.ObjectId, ref: 'Profile'}],
    Meetings: [{type: mongoose.Schema.Types.ObjectId, ref: 'Meeting'}]
})

module.exports = mongoose.model('Event', eventSchema)