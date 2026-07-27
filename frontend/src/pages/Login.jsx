import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await loginUser(data);

      alert("Login Successful!");

      navigate("/dashboard");

    } catch (err) {

      if (err.response) {
        alert(err.response.data.detail);
      } else {
        alert("Server Error");
      }

    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-slate-100">

      <div className="bg-white p-8 rounded-xl shadow-xl w-[400px]">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Login
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >

          <input
            {...register("email")}
            placeholder="Email"
            className="border p-3 rounded-lg w-full"
          />

          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg w-full"
          />

          <button
            className="bg-blue-600 w-full text-white p-3 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-6">

          Don't have an account?

          <Link
            className="text-blue-600 ml-2"
            to="/register"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );
}