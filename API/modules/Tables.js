import { Schema as _Schema, model } from 'mongoose';
const Schema = _Schema;

var tableSchema = new Schema({
  x: Number,
  y: Number,
  chosen: Boolean,
  index: Number
})

/**
 * module for date-results
 * @author anton byström
 */

var resultSchema = new Schema({
  tableList: { type: [_Schema.Types.ObjectId], ref: 'Table', required: true },
  size: number,
  width: number,
  height: number
});

export default {
  tables: model('TablesSchema', resultSchema),
  table: model('TableSchema', tableSchema)
}
