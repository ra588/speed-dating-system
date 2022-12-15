import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

/**
 * module for date-results
 * @author anton byström
 */

var resultSchema = new Schema({
  tableList: { type: [{
    x: Number,
    y: Number,
    chosen: Boolean,
    index: Number
  }], ref: 'Table', required: true },
  size: number,
  width: number,
  height: number
});

export default model('TablesSchema', resultSchema);
