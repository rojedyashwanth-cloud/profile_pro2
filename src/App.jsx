import React, { useState } from 'react';
import './App.css';

function App() {
  const [data] = useState({
    name: "ROJED YASHWANTH",
    role: "Developer",
    bio: "React.js developer focused on building clean, responsive user interfaces. Passionate about writing reusable components and modern frontend design.",
    status: [
      { label: "Posts", value: "11" },
      { label: "Followers", value: "150" },
      { label: "Following", value: "314" }
    ]
  });

  const BASEURL = import.meta.env.BASE_URL;

  return (
    <div className="app">
      <div className="profile">
        <img src={BASEURL + "user.jpg"} alt="profile" />

        <div className="info">
          <div className="name">{data.name}</div>
          <div className="role">{data.role}</div>
          <div className="bio">{data.bio}</div>

          <button className="follow">Follow</button>
          <button className="message">Message</button>
        </div>
      </div>

      <div className="status">
        {data.status.map((d) => (
          <div className="info" key={d.label}>
            <div className="value">{d.value}</div>
            <div className="label">{d.label.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
