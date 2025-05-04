import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import AuthContext from "../../provider/AuthContext";

const Register = () => {
  const { createUser, setUser, updateUser } = use(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password)
      .then((res) => {
        updateUser({ displayName: name, photoURL: photoURL })
          .then(() => {
            setUser(res.user);
            navigate("/");
          })
          .catch((err) => {
            console.log(err);
            setUser(res.user);
          });
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto mt-20 shrink-0 shadow-2xl py-5">
      <h1 className="text-2xl font-semibold text-center">
        Register your Account
      </h1>
      <div className="card-body">
        <form onSubmit={handleRegister} className="fieldset">
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            className="input"
            placeholder="Name"
            required
          />

          <label className="label">Photo URL</label>
          <input
            type="text"
            name="photoURL"
            className="input"
            placeholder="Photo URL"
            required
          />

          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="Password"
            required
          />
          <button type="submit" className="btn btn-neutral mt-4">
            Register
          </button>
        </form>
        <p className="font-semibold text-center">
          Already have an account?{" "}
          <Link className="text-secondary" to="/auth/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
