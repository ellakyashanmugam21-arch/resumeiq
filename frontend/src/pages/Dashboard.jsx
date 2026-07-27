import { logoutUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  const logout = () => {

    logoutUser();

    navigate("/login");

  };

  return (

    <div className="min-h-screen bg-slate-100 p-10">

      <div className="flex justify-between">

        <h1 className="text-4xl font-bold">

          ResumeIQ Dashboard

        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="mt-10 bg-white p-10 rounded-xl shadow">

        <h2 className="text-2xl font-semibold">

          🎉 Welcome to ResumeIQ

        </h2>

        <p className="mt-4">

          Authentication is working successfully.

        </p>

      </div>

    </div>

  );

}