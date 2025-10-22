import Button from "./Components/Elements/Button";
import FormTodo from "./Components/Fragments/FormTodo";
import HeaderTodo from "./Components/Fragments/HeaderTodo";
import { useTodoStore } from "./store/todoStore";
import { useEffect, useState } from "react";
import TaskList from "./Components/Fragments/TaskList";
import DoneTask from "./Components/Fragments/DoneTask";

function App() {
  const { getTodos, getDone } = useTodoStore();
  const [todoOpen, setTodoOpen] = useState(true);
  const [doneOpen, setDoneOpen] = useState(false);
  const handleTodoOpen = () => {
    setTodoOpen(true);
    setDoneOpen(false);
  };
  const handleDoneOpen = () => {
    setTodoOpen(false);
    setDoneOpen(true);
  };
  useEffect(() => {
    getTodos();
    getDone();
  }, []);
  const today = new Date();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="md:w-1/3 flex flex-col gap-3 items-center justify-center border rounded-2xl p-8">
        <HeaderTodo />
        <div className="text-lg">
          {`${today.getFullYear()}-${(today.getMonth() + 1)
            .toString()
            .padStart(2, "0")}-${today.getDate().toString().padStart(2, "0")}`}
        </div>
        <FormTodo />
        <div className="flex w-full">
          <Button
            className="py-2 px-3 shadow-2xl rounded-full w-full"
            onClick={handleTodoOpen}
          >
            Todo
          </Button>
          <Button
            className="py-2 px-3  shadow-2xl rounded-full w-full"
            onClick={handleDoneOpen}
          >
            Done
          </Button>
        </div>
        {todoOpen && <TaskList />}
        {doneOpen && <DoneTask />}
      </div>
    </div>
  );
}

export default App;
