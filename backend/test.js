import { assert } from 'console';
import test from 'node:test';
const request = require('request');
const Profile = require("./routes/Profile");
const Event = require("./routes/Event");
const Meeting = require("./routes/Meeting");
const DateResults = require("./routes/Date-results");

//url = "https://dt190g-speed-dating.herokuapp.com/";
url = "https://localhosts:3000/"


const postUser = {

}
request.post(url+"Profile").form({Profile:postUser})
test('test test', (t) => {
    assert.strictEqual(1,1)
})