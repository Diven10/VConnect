import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <form onSubmit={handleLogin} className="space-y-4">
        <h1 className="text-2xl font-bold text-cyan-400">Login</h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-64 p-2 text-black"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-64 p-2 text-black"
          required
        />

        <button className="w-full bg-cyan-500 p-2 font-bold">Login</button>
      </form>
    </div>
  );
}
