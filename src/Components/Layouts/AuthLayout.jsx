import { Link } from "react-router-dom";
const AuthLayout = ({ children, onSubmit ,type }) => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-3 border rounded-2xl  p-8">
        <div>
          <h1 className="font-bold text-lg">{type === "register" ? "Register" : "Login"}</h1>
        </div>
        <form action="" className="flex flex-col gap-3" onSubmit={onSubmit}>
          {children}
          <div className="flex text-sm">
            {type === "register" ? "Sudah punya akun?" : "Belum punya akun?"}
            <Link className="font-bold" to={type === "register" ? "/login" : "/register"}>
              {type === "register" ? "Login" : "Register"}
            </Link>
          </div>
          <div className="py-3 flex justify-center items-center">
            <button type="submit" className="py-2 px-3 border rounded-full">
              {type === "register" ? "Register" : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AuthLayout;
