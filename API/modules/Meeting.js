import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for meeting
 * @author anton byström
 */

var meetingSchema = new Schema({
    user1: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    user2: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    table: Number,
    user1Results: {type: _Schema.Types.ObjectId, ref: 'Date-results'},
    user2Results: {type: _Schema.Types.ObjectId, ref: 'Date-results'}
})

export default model('Meeting', meetingSchema);
