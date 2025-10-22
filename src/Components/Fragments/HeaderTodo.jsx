

const HeaderTodo = () => {
  const name = JSON.parse(localStorage.getItem("user"));
  return (
    <div className=" flex flex-col items-center justify-center gap-1 p-3">
      <h1 className="text-3xl font-bold">Todo List</h1>
      <p className="text-2xl">PT. Mencari Cinta Secati</p>
      <h3 className="text-xl ">{name.username}</h3>
    </div>
  );
};

export default HeaderTodo;
