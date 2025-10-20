import AuthLayout from "../Components/Layouts/AuthLayout";
import InputField from "../Components/Fragments/InputField";
import { useAuthStore } from "../store/AuthStore";
import { useState } from "react";

const registerPage = () => {
  const { register } = useAuthStore();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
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
    if (formData.password !== formData.confirmPassword) {
      alert("password tidak sama")
      return;
    }
    const success = register(formData.username, formData.password);
    if (success) {
      window.location.href = "/login";
    } else {
      alert("gagal daftar");
    }
  };
  return (
    <AuthLayout type="register" onSubmit={handleSubmit}>
      <InputField
        id="username"
        label="Username"
        type="text"
        placeholder="Masukan Username"
        value={formData.username}
        onChange={handleChange}
      />
      <InputField
        id="password"
        label="Password"
        type="password"
        placeholder="Masukan Password"
        value={formData.password}
        onChange={handleChange}
      />
      <InputField
        id="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Ulangi Password"
        value={formData.confirmPassword}
        onChange={handleChange}
      />
    </AuthLayout>
  );
};
export default registerPage;
