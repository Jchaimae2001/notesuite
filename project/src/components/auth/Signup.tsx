// src/components/auth/Signup.tsx
import React, { useState, ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { registerUser, loginUser } from "../../api/api";

interface SignupForm {
  username: string;
  fullName: string;
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  username: string;
  email: string;
}

const Signup: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SignupForm>({
    username: "",
    fullName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  console.log("Form submitted with data:", formData); // log the form data

  try {
    // Register user
    console.log("Sending registration request...");
    const registerResponse = await registerUser({ ...formData });
    console.log("Registration response:", registerResponse);

    // Login right after registering
    console.log("Sending login request...");
    const response: LoginResponse = await loginUser({
      email: formData.email,
      password: formData.password,
    });
    console.log("Login response:", response);

    // Save user to context & localStorage
    login({
      username: response.username,
      email: response.email,
      token: response.token,
    });
    console.log("User logged in successfully");

    navigate("/dashboard");
  } catch (err: any) {
    console.error("Error during signup/login:", err);
    setError(err.response?.data || "Erreur lors de l'inscription");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          S'inscrire
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700 mb-1">Nom d'utilisateur</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Nom d'utilisateur"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Nom complet"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mot de passe"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            S'inscrire
          </button>
        </form>

        <div className="mt-6 text-center text-gray-600">
          Déjà un compte ?{" "}
          <button
            className="text-blue-600 font-medium hover:underline"
            onClick={() => navigate("/login")}
          >
            Se connecter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
