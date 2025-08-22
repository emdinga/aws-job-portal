import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BrowseJobs from "./pages/BrowseJobs";
import PostJob from "./pages/PostJob";
import './amplify-config';
import { Amplify } from 'aws-amplify';
import awsExports from "aws-exports";
Amplify.configure(awsExports);

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/browse" element={<BrowseJobs />} />
        <Route path="/post" element={<PostJob />} />
      </Routes>
    </Router>
  );
}
