import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for date-results
 * @author anton byström
 */

var resultSchema = new Schema({
    user: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    shareDetails: Boolean,
    disinterests: [String],
    description: String
})

export default model('Date-results', resultSchema)
