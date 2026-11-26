const cl = console.log;
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/module/interfacetodo';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { UuidService } from 'src/app/service/uuid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoForm')todoForm ! : NgForm
  isInEditMode : boolean = false
  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output()emitUpdateTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>()
  @Input()getEditTodo ! : Itodo
  constructor(private _uuidService :UuidService,
              private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges
  (changes:SimpleChanges):void
{
  let editTodo = changes['getEditTodo'].currentValue;
  setTimeout(()=>{
    if(editTodo){
      this.todoForm.form.patchValue(editTodo)
      this.isInEditMode=true
    }
  })
}
 onAddTodo(){
    if(this.todoForm.invalid){
      this.todoForm.form.markAllAsTouched()
    }else{
      let todo = this.todoForm.value
      todo.todoId = this._uuidService.getUuid()
      cl(todo)
      this.emitNewTodo.emit(todo)
      this.todoForm.reset()
      this._snackBar.opensnackBar(`The new todo is added with id ${todo.todoId}`)
    }
  }

  //Update
  onUpdateTodo(){
    if(this.todoForm.invalid){
      this.todoForm.form.markAllAsTouched()
    }else{
      let updateObj:Itodo={...this.todoForm.form.value, todoId:this.getEditTodo.todoId}
      this.emitUpdateTodo.emit(updateObj)
      this.todoForm.reset()
      this.isInEditMode = false
    }
  }
}
