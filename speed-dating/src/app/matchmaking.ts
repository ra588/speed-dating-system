import { Connection } from "./service/_connections/connection";
import { Profile } from './Interfaces/Profile';
import { Event } from "./Interfaces/Event";
import { Meeting } from './Interfaces/Meeting';

export class matchmaking
{
    constructor(private connection: Connection){}

    women: Array<Profile> = [];
    men: Array<Profile> = [];
    meetings: Array<Meeting> = [];
    meeting!: Meeting;

    //takes an event and matchmakes participants
    matchmake(event: Event)
    {
        let temp = this.getRandomInt(this.women.length);

        this.meetings = event.meetings;

        //matchmakes one person per meeting
        for(var m=0; m<3; m++)
        {
            //gets all participants
            this.getParticipants(event);

            //makes sure that every man gets 3 meetings with 3 women
            for(var i=0; i<this.men.length; i++)
            {
                if(m != 0)
                {
                    //checks so no dublicates happens
                    while(!this.checkIfMeetingExists(this.women[temp], this.men[i], m))
                    {
                    temp = this.getRandomInt(this.women.length);
                    }
                }
                //makes the meeting
                this.meeting = {
                    _id: "",
                    user1: this.men[i],
                    user2: this.women[temp],
                    table: 0,
                    user1Results: {
                        shareDetails: false,
                        disInterests: [],
                        description: ""
                    },
                    user2Results: {
                        shareDetails: false,
                        disInterests: [],
                        description: ""
                    },
                    meetingNumber: m
                };

                //remove one woman from the pool so they don't get choosen twice per meeting
                const index = this.women.indexOf(this.women[temp], 0);
                    if (index > -1) 
                    {
                        this.women.splice(index, 1);
                    }
            }

            //clears the men array to prevent dublicates next loop
            this.men = [];
            this.meetings.push(this.meeting);
        }
        
        return event;
    }

    private getRandomInt(max: number)
    {
        return Math.floor(Math.random() * max);
    }

    //makes men and women into different arrays
    private getParticipants(event: Event)
    {
        for(var i=0; i<event.participants.length; i++)
        {
            if(event.participants[i].sex === "woman")
            {
                this.women.push(event.participants[i]);
            }
            else
            {
                this.men.push(event.participants[i]);
            }
        }
    }

    //check so they don't get meetings with the same person
    private checkIfMeetingExists(women: Profile, man: Profile, meetingNumber: number)
    {
        for(let i=0; i<this.meetings.length; i++)
        {
            if(this.meetings[i].user1.userName === man.userName && this.meetings[i].user2.userName === women.userName)
            {
                if(this.meetings[i].meetingNumber === meetingNumber)
                {
                    return true;
                }
            }
        }
        
        return false;
    }
}

