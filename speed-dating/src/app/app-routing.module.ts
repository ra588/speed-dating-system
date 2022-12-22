import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AllEventsComponent} from "./components/display-events/all-events/all-events.component";
import {PersonalEventsComponent} from "./components/display-events/personal-events/personal-events.component";

const routes: Routes = [
  { path: 'all-events/:profile', component: AllEventsComponent },
  { path: 'personal-events/:profile', component: PersonalEventsComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
