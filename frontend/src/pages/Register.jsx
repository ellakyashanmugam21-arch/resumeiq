import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await api.post("/auth/register", data);

      alert("Registration Successful!");

      navigate("/login");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.detail);
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <input
            {...register("full_name", { required: true })}
            placeholder="Full Name"
            className="w-full border rounded-lg p-3"
          />
          {errors.full_name && (
            <p className="text-red-500 text-sm">Full Name is required</p>
          )}

          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg p-3"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">Email is required</p>
          )}

          <input
            {...register("password", { required: true, minLength: 8 })}
            type="password"
            placeholder="Password"
            className="w-full border rounded-lg p-3"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">
              Password must be at least 8 characters
            </p>
          )}

          <button
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
          >
            Register
          </button>

        </form>

        <p className="mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;