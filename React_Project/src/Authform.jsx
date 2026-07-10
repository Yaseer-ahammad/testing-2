import { useState } from "react";
import "./AuthForm.css";

function AuthForm() {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function validate() {

    let newErrors = {};

   
    if (formData.username.trim() === "") {
      newErrors.username = "Username is required";
    }

  

    const emailPattern =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (formData.email === "") {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

  

    if (formData.password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

   

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    return newErrors;
  }

  function handleSubmit(e) {

    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
    } else {
      setErrors({});
      setSuccess("User Registered Successfully!");

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  }

  return (
    <div className="container">

      <form className="form" onSubmit={handleSubmit}>

        <h2>User Authentication</h2>

        <input
          type="text"
          name="username"
          placeholder="Enter Username"
          value={formData.username}
          onChange={handleChange}
        />

        <span className="error">
          {errors.username}
        </span>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <span className="error">
          {errors.email}
        </span>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <span className="error">
          {errors.password}
        </span>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <span className="error">
          {errors.confirmPassword}
        </span>

        <button type="submit">
          Register
        </button>

        <p className="success">
          {success}
        </p>

      </form>

    </div>
  );
}

export default AuthForm;