import { useState } from "react";
import { signUp } from "aws-amplify/auth";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      const { nextStep } = await signUp({
        username: email,
        password,
        options: {
          userAttributes: { email },
        },
      });

      if (nextStep.signUpStep === "CONFIRM_SIGN_UP") {
        setMessage("Registration successful! Please check your email for a confirmation code.");
      } else {
        setMessage("Registration successful!");
      }
    } catch (error: any) {
      console.error("Error signing up:", error);
      setMessage(error.message || "Error registering");
    }
  };

  return (
    <div>
      <h1>Register</h1>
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
      <button onClick={handleRegister}>Sign Up</button>
      <p>{message}</p>
    </div>
  );
}
