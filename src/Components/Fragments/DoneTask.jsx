import { useTodoStore } from "../../store/todoStore"
import Button from "../Elements/Button"
const DoneTask = () => {
    const {done, toggleTask, deleteTask} = useTodoStore();
    return (
        <>
             {done && done.length > 0 ? (
        done.map((task) => (
          <div
            key={task.id}
            className={`w-full border rounded-2xl p-3 mb-3 flex items-center gap-2 ${
                task.priority === "High" ? "bg-red-100" : task.priority === "Medium" ? "bg-blue-100" : "bg-green-100"
            }`}
          >
            <input
              type="checkbox"
              className="flex h-5 w-5 shrink border"
              checked={task.isDone}
              onChange={() => toggleTask(todo.id)}
            />
            <div className="flex-1 flex justify-between items-center">
              <div className="flex flex-col">
                <div className="font-medium">{task.task}</div>
                <div className="inline-block py-1 px-2 ml-3">
                  <span className={`mr-1 ${
                    task.priority === "High" ? "bg-red-500" : task.priority === "Medium" ? "bg-blue-500" : "bg-green-500"
                  }`}>{task.priority}</span>
                  <span>{task.createdAt}</span>
                </div>
              </div>
              <Button
                className="py-1 px-2 border rounded-sm cursor-pointer"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        ))
      ) : (
        <div className="w-full p-3 mb-3 flex items-center justify-center gap-2">
          <h1 className="text-center text-3xl">Tidak ada tugas selesai</h1>
        </div>
      )}
        </>
    )
}

export default DoneTask;