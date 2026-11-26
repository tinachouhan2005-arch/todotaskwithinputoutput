import { Component, OnInit } from '@angular/core';
import { todoArr } from 'src/app/const/todo';
import { Itodo } from 'src/app/module/interfacetodo';


@Component({
  selector: 'app-tododashboard',
  templateUrl: './tododashboard.component.html',
  styleUrls: ['./tododashboard.component.scss']
})
export class TododashboardComponent implements OnInit {
  todosArr=todoArr
  editTodo ! : Itodo
  constructor() { }

  ngOnInit(): void {
  }
  getNewTodo(todo:Itodo){
    this.todosArr.push(todo)
  }
  getEditTodo(todo:Itodo){
    this.editTodo = todo
  }
  getUpdateTodo(updateTodo:Itodo){
    let updateIndex = this.todosArr.findIndex(t => t.todoId === updateTodo.todoId)
    this.todosArr[updateIndex]=updateTodo
  }
  getDeleteTodo(id:string){
    let removeIndex = this.todosArr.findIndex(t => t.todoId === id)
    this.todosArr.splice(removeIndex,1)
  }
}

