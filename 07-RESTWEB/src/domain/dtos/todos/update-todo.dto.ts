export class UpdateTodoDto {
  private constructor(
    public readonly id: number,
    public readonly title?: string,
    public readonly completed?: boolean,
  ) {}

  get values() {
    const returnObject: { [key: string]: any } = {};
    if (this.title) {
      returnObject.title = this.title;
    }
    if (this.completed !== undefined) {
      returnObject.completed = this.completed;
    }
    return returnObject;
  }

  static update(props: { [key: string]: unknown }): [string?, UpdateTodoDto?] {
    const { id, title, completed } = props;
    if (!id || isNaN(Number(id))) {
      return ["Invalid ID", undefined];
    }
    if (!title && completed === undefined) {
      return ["At least one field (title or completed) is required", undefined];
    }
    if (title && typeof title !== "string") {
      return ["Title must be a string", undefined];
    }
    if (completed !== undefined && typeof completed !== "boolean") {
      return ["Completed must be a boolean", undefined];
    }
    return [undefined, new UpdateTodoDto(Number(id), title as string | undefined, completed as boolean | undefined)];
  }
}
