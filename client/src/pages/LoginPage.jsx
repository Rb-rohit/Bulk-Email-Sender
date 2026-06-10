import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {loginUser} from "../services/authService";

import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  

  const [form, setForm] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);
      login(res.data);
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message ||"Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-6 rounded-xl w-96 text-white"
      >
        <h2 className="text-2xl text-lime-400 mb-4">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          className="w-full p-3 mb-3 bg-zinc-800 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          className="w-full p-3 mb-4 bg-zinc-800 rounded"
        />

        <button className="w-full bg-lime-400 text-black py-3 rounded">
          Login
        </button>
      </form>
    </div>
  );
}