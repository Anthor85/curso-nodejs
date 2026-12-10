import { TodoDatasource, TodoEntity, UpdateTodoDto } from "../../domain";
import { CreateTodoDto } from "../../domain/dtos/todos/create-todo.dto";
import { prismaDB } from "../../data/postgreSQL";

export class TodoDatasourceImpl implements TodoDatasource {
  async getById(id: number): Promise<TodoEntity> {
    const todos = await prismaDB.todo.whereUnique({ id }).first();
    if (!todos) {
      throw new Error(`Todo with id ${id} not found`);
    }
    return TodoEntity.fromPrisma(todos);
  }

  async update(updateTodoDto: UpdateTodoDto): Promise<TodoEntity> {
    const updatedTodo = await prismaDB.todo
      .whereUnique({ id: updateTodoDto!.id })
      .update({
        title: updateTodoDto!.values.title,
        completed: updateTodoDto!.values.completed,
      });
    if (!updatedTodo) {
      throw new Error(`Todo with id ${updateTodoDto!.id} not found`);
    }
    return TodoEntity.fromPrisma(updatedTodo);
  }

  async delete(id: number): Promise<TodoEntity> {
    const deletedTodo = await prismaDB.todo.whereUnique({ id }).delete();
    if (!deletedTodo) {
      throw new Error(`Todo with id ${id} not found`);
    }
    return TodoEntity.fromPrisma(deletedTodo);
  }

  async create(createTodoDto: CreateTodoDto): Promise<TodoEntity> {
    const todos = await prismaDB.todo.create(createTodoDto);
    return TodoEntity.fromPrisma(todos);
  }

  async getAll(): Promise<TodoEntity[]> {
    const todos = await prismaDB.todo.all();
    return todos.map(TodoEntity.fromPrisma);
  }
}
