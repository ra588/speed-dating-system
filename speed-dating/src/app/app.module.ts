import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TableListComponent } from './Tables/table-list/table-list.component';
import { DisplayTablesComponent } from './Tables/display-tables/display-tables.component';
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
import { TableTemplateComponent } from './Tables/table-template/table-template.component';
import { ProfileImageComponent } from './components/user/profile-image/profile-image.component';
<<<<<<< HEAD
import { ShareContactComponent } from './components/user/share-contact/share-contact.component';
import { ShowMatchesComponent } from './components/user/show-matches/show-matches.component';
=======
import { RateMeetingComponent } from './components/user/rate-meeting/rate-meeting.component';
import { MyProfileComponent } from './components/my-profile.component';
>>>>>>> bfa0e291f7b73dbb64be781da49630c7a5056c3d

@NgModule({
  declarations: [
    AppComponent,
    TableListComponent,
    DisplayTablesComponent,
    ImageUploadComponent,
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
    TableTemplateComponent,
    ProfileImageComponent,
<<<<<<< HEAD
    ShareContactComponent,
    ShowMatchesComponent
=======
    RateMeetingComponent,
    MyProfileComponent
>>>>>>> bfa0e291f7b73dbb64be781da49630c7a5056c3d
  ],
  providers: [],
  bootstrap: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AppModule { }
