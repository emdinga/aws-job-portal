import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, confirmSignIn } from "aws-amplify/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [userForChallenge, setUserForChallenge] = useState<any>(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const user = await signIn({ username: email, password });

      if (user?.nextStep) {
        setMessage(`Additional step required`);
        setUserForChallenge(user);
      } else {
        navigate("/home");
      }
    } catch (error: any) {
      console.error("Error logging in:", error);
      setMessage(error.message || "Error logging in");
    }
  };

  const handleVerifyCode = async () => {
    try {
      if (!userForChallenge) return;

      // Only pass the user object; the code is set on the user before confirming
      if (userForChallenge.nextStep) {
        (userForChallenge.nextStep as any).code = code;
      }

      await confirmSignIn(userForChallenge);

      setMessage("Sign-in successful!");
      navigate("/home");
    } catch (error: any) {
      console.error("Error verifying code:", error);
      setMessage(error.message || "Error verifying code");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>

      {userForChallenge && (
        <>
          <input
            type="text"
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={handleVerifyCode}>Verify Code</button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
}