import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from 'src/app/module/interfacetodo';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
  @Input() todo:Itodo[] = []
  @Output()emitEditTodo : EventEmitter<Itodo>= new EventEmitter<Itodo>()
  @Output()emitDeleteTodo : EventEmitter<string> = new EventEmitter<string>()
  constructor() { }

  ngOnInit(): void {
  }
  onTodoEdit(todo:Itodo){
    this.emitEditTodo.emit(todo)
  }
  onTodoDelete(removeId:string){
    let getConformation = confirm(`Are you sure you want to delete this id ${removeId}`)
    if(getConformation){
      this.emitDeleteTodo.emit(removeId)
    }
  }

  onCheckChangeBox(todos:Itodo){
    todos.isCompleted = !todos.isCompleted
    }
}
