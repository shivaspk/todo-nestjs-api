import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class TodosService {
  private todos:Todo[] = [];
  create(createTodoDto: CreateTodoDto) {
    const todo:Todo = {
      id: randomUUID(),
      title: createTodoDto.title,
      description: createTodoDto.description,
      completed: createTodoDto.completed,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return todo;
  }

  findAll() {
    return this.todos;
  }

  findOne(id: string) {
    return this.todos.find(todo => todo.id === id);
  }

  update(id: string, updateTodoDto: UpdateTodoDto) {
    const todo = this.findOne(id);
    if (!todo) {
      throw new Error(`Todo with ID ${id} not found`);
    }
    Object.assign(todo, updateTodoDto);
    return todo;
  }

  remove(id: string) : {deleted: boolean, todo?: Todo} {
    const todo = this.findOne(id);
    if (!todo) {
      throw new Error(`Todo with ID ${id} not found`);
    }
    this.todos = this.todos.filter(t => t.id !== id);
    return { deleted: true, todo };
  }
}
