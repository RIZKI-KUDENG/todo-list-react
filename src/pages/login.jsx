import AuthLayout from "../Components/Layouts/AuthLayout";
import InputField from "../Components/Fragments/InputField";
import { useState } from "react";
import { useAuthStore } from "../store/AuthStore";
import { useNavigate } from "react-router-dom";

const loginPage = () => {
  const { login, error, isLoading } = useAuthStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if(success){
        navigate('/');
    }
  };

  return (
    <AuthLayout type="login" onSubmit={handleSubmit}>
      <InputField
        id="username"
        label="Username"
        type="text"
        placeholder="Masukan Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <InputField
        id="password"
        label="Password"
        type="password"
        placeholder="Masukan Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error ? <p className="text-red-700">Gagal</p> : ''}
      {isLoading ? <p className="text-blue-900">Loading</p> : ""}
    </AuthLayout>
  );
};
export default loginPage;
