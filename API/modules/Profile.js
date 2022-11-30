const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var profileSchema = new Schema({
    Name: {type: String, required: true},
    Password: {type: String, required: true},
    Organizer: {type: Boolean, required: true},
    Picture: String,
    PhoneNumber: Number,
    Description: String,
    Interests: [String],
    Events: [{type: mongoose.Schema.Types.ObjectId, ref: 'Event'}]
})

module.exports = mongoose.model('Profile', profileSchema);