"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, isAuthenticated } from "./lib/auth";

export default function LoginPage() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (login(user, pass)) {
      router.push("/dashboard");
    } else {
      setError("Usuário ou senha incorretos");
    }
  };

  if (isAuthenticated()) {
    router.push("/dashboard");
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <input
          type="text"
          placeholder="Usuário"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          className="border p-2 w-full mb-4 rounded"
          onChange={(e) => setPass(e.target.value)}
        />

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <button className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700">
          Entrar
        </button>
      </form>
    </div>
  );
}
