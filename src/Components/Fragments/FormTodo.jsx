import Button from "../Elements/Button";
import { usePriorityButtonStore } from "../../store/priorityButtonStore";
import { useState } from "react";
import { useTodoStore } from "../../store/todoStore";

const FormTodo = () => {
  const { priority, setPriority } = usePriorityButtonStore();
  const { addTodo } = useTodoStore();
  const [formData, setFormData] = useState({
    id: Date.now(),
    task: "",
    priority: priority,
    isDone: false,
    createdAt: new Date().toLocaleString(),
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = { ...formData, priority };
    addTodo(finalData);
    setFormData({
      id: Date.now(),
      task: "",
      priority: priority,
      isDone: false,
      createdAt: new Date().toLocaleString(),
    });
    setPriority(priority);
  };

  const getButtonStyle = (level) => {
    if (priority === level) {
      if (level === "Low") return "bg-green-500 text-white";
      if (level === "Medium") return "bg-blue-500 text-white";
      if (level === "High") return "bg-red-500 text-white";
    }
    return "bg-gray-100 text-black hover:bg-gray-200";
  };
  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <div action="" className="flex flex-col">
        <label htmlFor="">Add Task</label>
        <textarea
          onChange={handleChange}
          name="task"
          id="task"
          className="h-25 border rounded"
        ></textarea>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="">Add Priority</label>
        <div className="w-full flex justify-between items-center gap-7">
          {["Low", "Medium", "High"].map((level) => (
            <Button
              type="button"
              key={level}
              className={`border py-2 px-4 rounded-lg ${getButtonStyle(
                level
              )} cursor-pointer`}
              onClick={() => setPriority(level)}
            >
              {level}
            </Button>
          ))}
        </div>
      </div>
      <Button
        type="submit"
        className="py-2 px-3 border rounded-full cursor-pointer"
      >
        Add Task
      </Button>
    </form>
  );
};
export default FormTodo;
