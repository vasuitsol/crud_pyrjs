import { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/add_user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      console.log("Success:", data);
      alert("User registered successfully!");

      // clear form
      setForm({ name: "", email: "", password: "" });

    } catch (error) {
      console.error("Error:", error);
      alert("Registration failed");
    }
  };

  return (
    <div className="register-container container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4"></div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4"></div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4"></div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-primary w-100">
              Register
            </button>
          </div>
          <div className="col-md-4"></div>
        </div>
      </form>
    </div>
  );
};

export default Register;
