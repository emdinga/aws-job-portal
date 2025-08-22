import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, signUp, confirmSignUp } from "aws-amplify/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const navigate = useNavigate();

  // Sign up a new user
  const handleSignUp = async () => {
    try {
      await signUp({ username: email, password });
      setMessage("Check your email for a confirmation code.");
      setNeedsConfirmation(true);
    } catch (error: any) {
      console.error("Error signing up:", error);
      setMessage(error.message || "Error signing up");
    }
  };

  // Confirm sign up
  const handleConfirmSignUp = async () => {
    try {
      await confirmSignUp({ username: email, confirmationCode: code });
      setMessage("Account confirmed! You can now log in.");
      setNeedsConfirmation(false);
    } catch (error: any) {
      console.error("Error confirming sign up:", error);
      setMessage(error.message || "Error confirming sign up");
    }
  };

  // Login after confirmation
  const handleLogin = async () => {
    try {
      const user = await signIn({ username: email, password });

      if (user.nextStep.signInStep === "DONE") {
        setMessage("Sign-in successful!");
        navigate("/home");
      } else if (user.nextStep.signInStep === "CONFIRM_SIGN_UP") {
        setMessage("Please confirm your account before logging in.");
        setNeedsConfirmation(true);
      } else {
        setMessage(`Unexpected step: ${user.nextStep.signInStep}`);
      }
    } catch (error: any) {
      console.error("Error logging in:", error);
      setMessage(error.message || "Error logging in");
    }
  };

  return (
    <div>
      <h1>Login / Sign Up</h1>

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

      {!needsConfirmation ? (
        <>
          <button onClick={handleSignUp}>Sign Up</button>
          <button onClick={handleLogin}>Login</button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter confirmation code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={handleConfirmSignUp}>Confirm Code</button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
}
