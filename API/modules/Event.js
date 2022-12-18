import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for event
 * @author anton byström
 * @author Sven Englsperger Raswill
 */
var eventSchema = new Schema({
  Location: { type: _Schema.Types.ObjectId, ref: 'Tables' },
  Tables: {
    tableList: [{
      x: Number,
      y: Number,
      index: Number
    }],
    size: Number,
    width: Number,
    height: Number
  },
  Map: String,
  Date: Date,
  Participants: [{ type: _Schema.Types.ObjectId, ref: 'Profile' }],
  Meetings: [{ type: _Schema.Types.ObjectId, ref: 'Meeting' }]
})

export default model('Event', eventSchema)
