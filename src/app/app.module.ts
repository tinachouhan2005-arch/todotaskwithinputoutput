import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TododashboardComponent } from './component/tododashboard/tododashboard.component';
import { TodoFormComponent } from './component/tododashboard/todo-form/todo-form.component';
import { TodolistComponent } from './component/tododashboard/todolist/todolist.component';

import{MatButtonModule}from'@angular/material/button'
import{MatIconModule}from'@angular/material/icon'
import{MatSnackBarModule}from'@angular/material/snack-bar'
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    TododashboardComponent,
    TodoFormComponent,
    TodolistComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
