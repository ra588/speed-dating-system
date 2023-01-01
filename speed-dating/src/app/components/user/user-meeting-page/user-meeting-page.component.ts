import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { Observer } from 'rxjs';
import { Codes } from 'src/app/service/Socket/Codes';
import { Message } from 'src/app/service/Socket/Message';
import { Socket } from 'src/app/service/Socket/socket';
import { Event } from 'src/app/Interfaces/Event';
import { Connection } from 'src/app/service/_connections/connection';
import { Tables } from 'src/app/Tables/Tables';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-user-meeting-page',
  templateUrl: './user-meeting-page.component.html',
  styleUrls: ['./user-meeting-page.component.css'],
})
export class UserMeetingPageComponent implements OnInit {
  @Input() eventID: string = '';
  private socket: Socket | undefined;
  event: Event | undefined;
  started: boolean = false;
  @Input() userID: string = '';
  user: Profile | undefined;

  index: Number = -1;

  message: Message = {
    name: 'placeholder',
    message: '',
    stage: 0,
    code: Codes.NONE,
  };

  // Observer that handles getting the messages
  obs: Observer<Message> = {
    /**
     * The next-event is when the next message comes
     * @param data is a {@link Message}
     */
    next: (data: Message) => {
      switch (data.code) {
        case Codes.START:
          this.started = true;
          break;
        case Codes.NEXT:
          if (data.stage > 0) this.started = true;
          break;
        case Codes.END:
          this.socket?.close();
          this.socket = undefined;
          this.started = false;
          break;
        default:
          break;
      }
      this.getEvent();
      this.message.code = Codes.NONE;
    },
    error: (err) => {
      console.log(err);
    },
    complete: () => {},
  };

  constructor(
    private conn: Connection,
    private currentRoute: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    // TODO add check for correct user
    if (this.eventID == '') {
      this.eventID = this.currentRoute.snapshot.paramMap.get('eventID')!!;
    }
    if(this.userID == '') {
      this.userID = this.currentRoute.snapshot.paramMap.get('userID')!!;
    }
    this.getEvent();
    if (this.userID != '') {
      this.conn.getProfile(this.userID).subscribe({
        next: (data: Profile) => {
          this.user = data;
        },
        error: (err) => console.log(err),
      });
    }
    this.index = this.getIndex();
  }

  getIndex(): Number {
    if(this.event && this.user)
      return this.event!!.meetings.find(a => a.user1 === this.user || a.user2 === this.user)!!.table!!;
    return -1;
  }

  /**
   * Send a request to the API to get the information about the current event
   */
  private getEvent() {
    this.conn.getEvent(this.eventID).subscribe({
      next: (data) => {
        if (data.currentStage == undefined) data.currentStage = 0;
        this.event = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  /**
   * A helper-method that is used to start a connection to a socket
   */
  connect(): boolean {
    this.socket = new Socket(this.event!!.socket, this.obs);
    this.started = true;
    return true;
  }

  /**
   * Handles recieving an event with Tables
   * @param tables are the recieved {@link Tables}
   */
  getTables(tables: Tables): void {
    this.event!!.tables = tables;
  }

  public meeting: Meeting | undefined;

  /**
   * Used to recieve which index was clicked
   * Can be used to further go to the meeting itself
   * @param event is the index-number of the clicked table
   */
  clickedIndex(event: Number): void {
    // const meeting = this.event?.meetings.find((a) => a.table == event);
    // if (meeting) {
    //   this.conn.getMeeting(meeting?._id).subscribe({
    //     next: (data: Meeting) => {
    //       this.meeting = data;
    //     },
    //     error: (err) => console.log(err),
    //   });
    // } else console.log(meeting);
  }

  /**
   * Used to close the Socket
   * Uses the {@link Socket}'s own endMeeting-method
   */
  close(): void {
    // this.socket?.endMeeting(baseMessage);
  }

  /**
   * Used to navigate back from the page
   */
  back(): void {
    this.location.back();
  }
}
