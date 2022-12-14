import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for date-results
 * @author anton byström
 */

var resultSchema = new Schema({
    User: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    ShareDetails: Boolean,
    Disinterests: [String],
    Description: String
})

export default model('Date-result', resultSchema)