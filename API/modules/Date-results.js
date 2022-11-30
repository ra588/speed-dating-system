const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var resultSchema = new Schema({
    User: {type: mongoose.Schema.Types.ObjectId, ref: 'Profile', required: true},
    ShareDetails: Boolean,
    Disinterests: [String],
    Description: String
})

module.exports = mongoose.model('Date-result', resultSchema)