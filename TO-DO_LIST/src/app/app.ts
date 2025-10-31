import { Component, OnInit } from '@angular/core';
import { Task } from './task';
import { TaskService } from './task.service';
import { FormsModule } from '@angular/forms';   // ✅ import FormsModule
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports :[FormsModule,NgFor],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  tasks: Task[] = [];
  newTask: string = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  addTask(): void {
    if (this.newTask.trim() === '') return;

    const task: Task = {
      title: this.newTask,
      completed: false
    };

    this.taskService.addTask(task).subscribe(() => {
      this.loadTasks();  // refresh list
      this.newTask = ''; // clear input
    });
  }

  toggleTaskCompletion(task: Task): void {
    const updatedTask = { ...task, completed: !task.completed };
    this.taskService.updateTask(updatedTask).subscribe(() => {
      task.completed = !task.completed;
    });
  }

  deleteTask(id?: number): void {
    if (!id) return;
    this.taskService.deleteTask(id).subscribe(() => {
      this.tasks = this.tasks.filter(task => task.id !== id);
    });
  }
}