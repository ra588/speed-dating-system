const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var meetingSchema = new Schema({
    User1: {type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true},
    User2: {type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true},
    Table: Number,
    User1Results: {type: mongoose.Schema.Types.ObjectId, ref: 'Date-results'},
    User2Results: {type: mongoose.Schema.Types.ObjectId, ref: 'Date-results'}
})

module.exports = mongoose.model('Meeting', meetingSchema);