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
    meeting: Meeting = {
        _id: "",
        user1: undefined,
        user2: undefined,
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
        meetingNumber: 0
    };

    matchmake(event: Event)
    {
        let temp = this.getRandomInt(this.women.length);

        this.meetings = event.meetings;

        this.getParticipants(event);

        for(var m=0; m<3; m++)
        {
            
            for(var i=0; i<this.men.length; i++)
            {   
                
                while(!this.checkIfMeetingExists(this.women[temp], this.men[i], m))
                {
                    temp = this.getRandomInt(this.women.length);
                }
                
            }
        }

        

        return event;
    }

    private getRandomInt(max: number)
    {
        return Math.floor(Math.random() * max);
    }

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

