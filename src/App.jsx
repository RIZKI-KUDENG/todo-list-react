import { useState } from "react";
import { useAuth } from "./Hooks/UseAuth";
import { Link } from "react-router-dom";
function App() {
  const [formData, setFormData] = useState({});
  const { register, login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const result = register(
      formData.username,
      formData.password,
      formData.confirmPassword
    )
    if (result.success){
      alert(result.message);
    }else {
      alert(result.message);
    }
  };
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-3 border rounded-2xl  p-8">
        <div>
          <h1 className="font-bold text-lg">Register</h1>
        </div>
        <form action="" className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <div className=" flex flex-col">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              className="py-1 px-1 border"
              onChange={handleChange}
            />
          </div>
          <div className=" flex flex-col">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="py-1 px-1 border"
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              id="confirmPassword"
              className="py-1 px-1 border"
              onChange={handleChange}
            />
          </div>
          <div className="flex text-sm">
            <p>Sudah punya akun?</p>
            <Link className="font-bold" to="/login">Login</Link>
          </div>
          <div className="py-3 flex justify-center items-center">
            <button type="submit" className="py-2 px-3 border rounded-full">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
