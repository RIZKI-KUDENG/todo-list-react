import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("users")) || [],
  error: null,
  isLoading: false,

  login: (username, password) => {
    set({ isLoading: true });
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      sessionStorage.setItem("isLogin", JSON.stringify(user.username));
      set({ isLoading: false });
      return true;
    } else {
      alert("user tidak ditemukan");
      set({ isLoading: false, error: "user tidak ditemukan" });
      return false;
    }
  },
  register: (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || []
    const newUser = {
      username: username,
      password: password,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    set({ isLoading: false, user: users });
    return true;
  },
}));
