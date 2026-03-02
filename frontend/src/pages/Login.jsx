const Login = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <a href="http://localhost:5000/auth/google" 
         className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors">
        Login with Google
      </a>
    </div>
  );
};

export default Login;