import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observer } from 'rxjs';
import { Event } from 'src/app/Interfaces/Event';
import { Profile } from 'src/app/Interfaces/Profile';
import { Message } from 'src/app/service/Socket/Message';
import { Socket } from 'src/app/service/Socket/socket';
import { Connection } from 'src/app/service/_connections/connection';
import { Tables } from 'src/app/Tables/Tables';
import { Codes } from 'src/app/service/Socket/Codes';

const baseMessage: Message = {
  name: 'placeholder',
  message: '',
  stage: 0,
  code: 0,
};

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css'],
})
/**
 * Component to handle the Meeting-page, specifically for the organizer
 * @author Sven Englsperger Raswill
 */
export class OrgMeetingPageComponent implements OnInit {
  @Input() eventID: string = '';
  profiles: Array<Profile> = [];
  organizer: Profile | undefined;
  event: Event | undefined;
  socket: Socket | undefined;
  edit: Boolean = false;
  started: boolean = false;

  baseMessage: Message = {
    name: 'placeholder',
    message: '',
    stage: 0,
    code: 0,
  };

  obs: Observer<Message> = {
    next: (data) => {
      switch(data.code) {
        case Codes.START:
          this.started = true;
          break;
        case Codes.NEXT: 
          break;
        case Codes.END:
          this.socket = undefined;
          this.started = false;
          break;
        default:
          break;
      }
      this.getEvent();
      console.log(data);
      this.baseMessage.code = baseMessage.code;
      this.baseMessage.stage = data.stage;
    },
    error: (err) => {
      console.log(err);
    },
    complete: () => { },
  };

  constructor(
    private conn: Connection,
    private currentRoute: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (this.eventID == '')
      this.eventID = this.currentRoute.snapshot.paramMap.get('eventID')!!;
    this.getEvent();
  }

  /**
   * Send a request to the API to get the information about the current event
   */
  private getEvent() {
    this.conn.getEvent(this.eventID).subscribe({
      next: (data) => {
        if (data.currentStage == undefined) data.currentStage = 0;
        this.event = data;
        this.profiles = data.participants;
        if (this.organizer == undefined) this.organizer = data.organizer;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  /**
   * Used to start the eventID
   */
  start(): void {
    this.started = true;
    this.conn
      .getSpecSocket(
        this.event!!._id.toString() + '/' + this.event!!.socket.toString()
      )
      .subscribe((socket) => {
        this.socket = new Socket(socket.socket, this.obs);
        const message = this.baseMessage;
        message.name = this.organizer!!.name;
        this.socket.startMeeting(message);
      });
  }

  connect(): void {
    this.socket = new Socket(this.event!!.socket, this.obs);
    this.started = true;
  }

  close(): void {
    // this.conn.deleteSocket(
    //     this.event!!._id.toString() + '/' + this.event!!.socket.toString()
    // ).subscribe((data) => {
    //   console.log(data);
    //   this.started = false;
    // })
    this.socket?.endMeeting(baseMessage);
  }

  /**
   * Used to change to the next stage
   */
  nextStage(): void {
    const message = this.baseMessage;
    message.name = this.organizer!!.name;
    this.socket?.changeMeetingStage(message);
  }

  /**
   * Used to hide and show an element that is clicked
   * @param elem is the element to hide or show
   */
  showHide(elem: any): void {
    if (elem.classList.contains('hidden')) elem.classList = '';
    else elem.classList += 'hidden';
  }

  /**
   * Start to edit an event
   */
  editEvent(): void {
    this.edit = true;
  }

  /**
   * Done editing an event
   */
  saveEvent(): void {
    this.edit = false;
    this.conn.putEvent(this.eventID, this.event!!).subscribe((data) => {
      if (data.currentStage == undefined) data.currentStage = 0;
      if (this.socket) {
        const message = this.baseMessage;
        message.name = this.organizer!!.name;
        message.stage = data.currentStage;
        this.socket.sendMessage(message);
      } else {
        this.event = data;
      }
    });
  }

  /**
   * Handles recieving an event with Tables
   * @param tables are the recieved {@link Tables}
   */
  getTables(tables: Tables): void {
    this.event!!.tables = tables;
  }

  /**
   * Used to recieve which index was clicked
   * Can be used to further go to the meeting itself
   * @param event is the index-number of the clicked table
   */
  clickedIndex(event: Number): void {
    const meeting = this.event?.meetings.find((a) => a.table == event);
    this.router.navigateByUrl(''); // TODO add the correct URL and info
    console.log(meeting);
  }
}
