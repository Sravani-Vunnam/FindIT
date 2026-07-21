import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

const Login = () => {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue using FindIT."
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default Login;