import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, signOut } from "aws-amplify/auth";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        navigate("/login");
      }
    };

    checkUser();
  }, [navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      {user ? (
        <>
          <h1>Welcome, {user.username}</h1>
          <div style={{ margin: "2rem 0" }}>
            <button
              onClick={() => navigate("/browse")}
              style={{ marginRight: "1rem" }}
            >
              Browse Jobs
            </button>
            <button onClick={() => navigate("/post")}>Post a Job</button>
          </div>
          <button onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
