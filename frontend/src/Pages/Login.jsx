import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { TbLock, TbMail } from "react-icons/tb";
import api, { getErrorMessage } from "../api/api";
import { authSlice } from "../Redux/authSlice";
import AuthLayout from "../Components/AuthLayout";
import Field from "../Components/Field";

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    api
      .post("/auth/login", user)
      .then((res) => dispatch(authSlice.actions.login(res.data.data)))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  // After login the token is saved, so go to the home page
  if (token) return <Navigate to="/" />;

  return (
    <AuthLayout title="Welcome back" text="Login to see what people are saying.">
      <form onSubmit={handleSubmit}>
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
          autoComplete="current-password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-primary btn-lg w-100 mt-2 mb-3" disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>
        <p className="text-secondary text-center mb-0">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
