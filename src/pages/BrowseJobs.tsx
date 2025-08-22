import { useEffect, useState } from "react";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
}

export default function BrowseJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    // Temporary mock data (replace with API call later)
    setJobs([
      { id: "1", title: "Frontend Developer", company: "TechCorp", location: "Remote" },
      { id: "2", title: "Backend Engineer", company: "CloudWorks", location: "New York" },
      { id: "3", title: "Full Stack Developer", company: "InnovateX", location: "San Francisco" },
    ]);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Browse Jobs</h1>
      {jobs.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {jobs.map((job) => (
            <li
              key={job.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <h2>{job.title}</h2>
              <p>
                <strong>Company:</strong> {job.company}
              </p>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <button>Apply</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No jobs available.</p>
      )}
    </div>
  );
}
