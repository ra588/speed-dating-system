import  assert  from 'node:assert';
import { test } from 'node:test';
import { connect, disconnect } from 'mongoose';
import profileSchema from '../modules/Profile.js';
import meetingSchema from '../modules/Meeting.js';
import eventSchema from '../modules/Event.js';
import resultSchema from '../modules/Date-results.js';

var profileA = new profileSchema();
    profileA.Name = "anton";
    profileA.Password = "partyIntheHouse";
    profileA.Organizer = true;
    profileA.Picture  = "img.jpg";
    profileA.PhoneNumber = 694208008;
    profileA.Description = "Det var bara ett helvete med det här";
    profileA.Interests = ["dator", "film", "ost"];
    profileA.Events = [];

var profileB = new profileSchema();
    profileB.Name = "sven";
    profileB.Password = "partyIntheHouse";
    profileB.Organizer = false;
    profileB.Picture  = "img.jpg";
    profileB.PhoneNumber = 694208008;
    profileB.Description = "Det var bara ett helvete med det här";
    profileB.Interests = ["flyga", "film", "ost"];
    profileB.Events = [];

var eventA = new eventSchema();
    eventA.Location = "rymden";
    eventA.Map = "mapImg";
    eventA.Date = new Date();
    eventA.Participants = [profileA, profileB];
    eventA.Meetings = [meetingA];

var eventB = new eventSchema();
    eventB.Location = "stellaris";
    eventB.Map = "mapImg";
    eventB.Date = new Date();
    eventB.Participants = [profileB, profileA];
    eventB.Meetings = [meetingA];

var meetingA = new meetingSchema();
    meetingA.User1 = profileA;
    meetingA.User2 = profileB;
    meetingA.Table = 3;
    meetingA.User1Results = "";
    meetingA.User2Results = "";

profileA.Events = [eventA];
console.log(profileA);

test('test phone number', (t) => {
  assert.equal(profileA.PhoneNumber, profileB.PhoneNumber);
});

test('profiles not equal', (t) => {
    assert.notEqual(profileA, profileB);
});

test('event participants', (t) => {
    assert.deepEqual(eventA.Participants.sort(), eventB.Participants.sort());
})


function checkUsers(event) {
    event.Participants.sort();
    return event.Participants;
}
