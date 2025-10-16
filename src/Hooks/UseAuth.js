export const useAuth = () => {
  const register = (username, password, confirmPassword) => {
    if (password !== confirmPassword) {
      // return alert("password tidak cocok");
      return { success: false, message: "password tidak cocok" };
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    // let users = localStorage.getItem("users")
    // if (!users){
    //         users = [];
    // }else {
    //         users = JSON.parse(users);
    // }
    if (users.find((user) => user.username === username)) {
      // return alert("username sudah terdaftar");
      return { success: false, message: "username sudah terdaftar" };
    }
    const newUser = {
      username: username,
      password: password,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    // return alert("berhasil daftar");
    return { success: true, message: "berhasil daftar" };
  };
  const login = (username, password) => {
    const users = localStorage.getItem("users");
    if (!users) {
      return { success: false, message: "user tidak ditemukan" };
    }
    const user = JSON.parse(users);
    if (user.find((u) => u.username === username && u.password === password)) {
      sessionStorage.setItem("isLogin", "true");
      return { success: true, message: "berhasil login" };
    } else {
      return { success: false, message: "user & password salah" };
    }
  };
  return {
    register,
    login,
  };
};
