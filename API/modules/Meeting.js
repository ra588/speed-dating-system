import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for meeting
 * @author anton byström
 */

var meetingSchema = new Schema({
    User1: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    User2: {type: _Schema.Types.ObjectId, ref: 'Profile', required: true},
    Table: Number,
    User1Results: {type: _Schema.Types.ObjectId, ref: 'Date-results'},
    User2Results: {type: _Schema.Types.ObjectId, ref: 'Date-results'}
})

export default model('Meeting', meetingSchema);