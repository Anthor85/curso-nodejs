const todos = [
  {
    id: 1,
    title: "Learn TypeScript",
    completed: false,
    createdAt: new Date(),
  },
  {
    id: 2,
    title: "Build a REST API",
    completed: false,
    createdAt: new Date(),
  },
  {
    id: 3,
    title: "Deploy the application",
    completed: false,
    createdAt: new Date(),
  },
];

export class TodosController {
  // Inyección de dependencias
  constructor() {}

  public getTodos = (req: any, res: any) => {
    res.json(todos);
  };

  public getTodoById = (req: any, res: any) => {
    const { id } = req.params;
    if (isNaN(parseInt(id))) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const todo = todos.find((t) => t.id === parseInt(id));
    return todo
      ? res.json(todo)
      : res.status(404).json({ message: "Todo not found" });
  };

  public createTodo = (req: any, res: any) => {
    console.log("Request body:", req.body); // Log the request body for debugging
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    const newTodo = {
      id: todos.length + 1,
      title,
      completed: false,
      createdAt: new Date(),
    };
    todos.push(newTodo);
    return res.status(201).json(newTodo);
  };

  public updateTodo = (req: any, res: any) => {
    const id = +req.params.id;
    const { title, completed } = req.body;
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const todoIndex = todos.findIndex((t) => t.id === id);
    if (todoIndex === undefined || todoIndex === -1) {
      return res.status(404).json({ message: "Todo not found" });
    }
    if (title !== undefined) {
      todos[todoIndex!]!.title = title;
    }
    if (completed !== undefined) {
      todos[todoIndex]!.completed = completed;
    }
    return res.json(todos[todoIndex]);
  };

  public deleteTodo = (req: any, res: any) => {
    const id = +req.params.id;
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const todoIndex = todos.findIndex((t) => t.id === id);
    if (todoIndex === undefined || todoIndex === -1) {
      return res.status(404).json({ message: "Todo not found" });
    }
    todos.splice(todoIndex, 1);
    return res.status(204).send();
  };
}
