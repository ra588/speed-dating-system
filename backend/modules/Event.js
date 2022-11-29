const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var eventSchema = new Schema({
    Location: {type: String, required: true},
    Map: Image,
    Date: Date,
    Participants: [{type: mongoose.Schema.Types.ObjectId, ref: 'Profile' ,  required: true}],
    Meetings: [{type: mongoose.Schema.Types.ObjectId, ref: 'Meeting', required: true}]
})

module.exports = mongoose.model('Event', eventSchema)