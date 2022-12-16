import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/user/register/register.component';
import { TableInfoComponent } from './components/organizer/table-info/table-info.component';
import { MeetingInfoComponent } from './components/user/meeting-info/meeting-info.component';
import { ProfileInfoComponent } from './components/user/profile-info/profile-info.component';
import { InterestsComponent } from './components/user/interests/interests.component';
import { MeetingTableComponent } from './components/user/meeting-table/meeting-table.component';
import { EventComponent } from './components/organizer/event/event.component';
import { ParticipantInfoComponent } from './components/organizer/participant-info/participant-info.component';
import { FlaggedComponent } from './components/organizer/flagged/flagged.component';
import { ImageUploadComponent } from './components/image-upload/image-upload.component';
import { LoginFormComponent } from './app/login-form/login-form.component';
import { FormsModule } from '@angular/forms';
import { DisplayMeetingsComponent } from './components/user/display-meetings/display-meetings.component';
import { ChunkPipe } from './pipes/chunk.pipe';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    TableInfoComponent,
    MeetingInfoComponent,
    ProfileInfoComponent,
    InterestsComponent,
    MeetingTableComponent,
    EventComponent,
    ParticipantInfoComponent,
    FlaggedComponent,
    ImageUploadComponent,
    LoginFormComponent,
    DisplayMeetingsComponent,
    ChunkPipe
  ],
  providers: [],
  bootstrap: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    CommonModule
  ]
})
export class AppModule { }

