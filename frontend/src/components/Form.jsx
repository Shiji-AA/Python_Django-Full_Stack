import { useState } from "react";
import api from "../api";

function Form({ route, method }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/${route}`, formData);
      console.log(res.data);
      setMessage("✅ Registered successfully!");
    } catch (error) {
      console.error(error.response?.data || error.message);
      setMessage("❌ Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">
        {method === "register" ? "Register" : "Login"}
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          className="border w-full p-2 mb-3 rounded"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-3 rounded"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
      {message && <p className="text-center mt-3">{message}</p>}
    </div>
  );
}

export default Form;
