import Button from "../Elements/Button";
import { useTodoStore } from "../../store/todoStore";
const TaskList = () => {
     const { todos, toggleTask, deleteTask } = useTodoStore(); 
    return (
         <>
      {todos && todos.length > 0 ? (
        todos.map((todo) => (
          <div
            key={todo.id}
            className={`w-full border rounded-2xl p-3 mb-3 flex items-center gap-2 ${
                todo.priority === "High" ? "bg-red-100" : todo.priority === "Medium" ? "bg-blue-100" : "bg-green-100"
            }`}
          >
            <input
              type="checkbox"
              className="flex h-5 w-5 shrink border"
              checked={todo.isDone}
              onChange={() => toggleTask(todo.id)}
            />
            <div className="flex-1 flex justify-between items-center">
              <div className="flex flex-col">
                <div className="font-medium">{todo.task}</div>
                <div className="inline-block py-1 px-2 ml-3">
                  <span className={`mr-1 ${
                    todo.priority === "High" ? "bg-red-500" : todo.priority === "Medium" ? "bg-blue-500" : "bg-green-500"
                  }`}>{todo.priority}</span>
                  <span>{todo.createdAt}</span>
                </div>
              </div>
              <Button
                className="py-1 px-2 border rounded-sm cursor-pointer"
                onClick={() => deleteTask(todo.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        ))
      ) : (
        <div className="w-full p-3 mb-3 flex items-center justify-center gap-2">
          <h1 className="text-center text-3xl">Tidak ada todo</h1>
        </div>
      )}
    </>
    )
}

export default TaskList;