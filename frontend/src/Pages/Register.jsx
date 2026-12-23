import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TbAt, TbLock, TbMail, TbUser } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import { authSlice } from "../Redux/authSlice";
import AuthLayout from "../Components/AuthLayout";
import Field from "../Components/Field";

const Register = () => {
  const [user, setUser] = useState({ name: "", username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    api
      .post("/auth/register", user)
      .then((res) => dispatch(authSlice.actions.login(res.data.data)))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  if (token) return <Navigate to="/" />;

  return (
    <AuthLayout title="Create your account" text="It takes less than a minute.">
      <form onSubmit={handleSubmit}>
        <Field
          label="Name"
          icon={TbUser}
          name="name"
          type="text"
          autoComplete="name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <Field
          label="Username"
          icon={TbAt}
          name="username"
          type="text"
          autoComplete="username"
          hint="English letters and numbers only"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />
        <Field
          label="Email"
          icon={TbMail}
          name="email"
          type="email"
          autoComplete="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <Field
          label="Password"
          icon={TbLock}
          name="password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters"
          minLength="8"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-primary btn-lg w-100 mt-2 mb-3" disabled={loading}>
          {loading ? "Please wait..." : "Register"}
        </button>
        <p className="text-secondary text-center mb-0">
          Have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
