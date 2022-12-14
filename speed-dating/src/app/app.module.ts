import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TableListComponent } from './Tables/table-list/table-list.component';
import { DisplayTablesComponent } from './Tables/display-tables/display-tables.component';

@NgModule({
  declarations: [
    AppComponent,
    TableListComponent,
    DisplayTablesComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
