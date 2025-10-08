import React, { useState, useEffect } from 'react';

const API = 'http://localhost:4000/api';

function App() {
  const [items, setItems] = useState([]);
  const [videos, setVideos] = useState([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedUser, setLoggedUser] = useState(null);

  const login = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      setLoggedUser(await res.json());
      fetchItems();
      fetchVideos();
    } else {
      alert('Login failed');
    }
  };

  const fetchItems = async () => {
    const res = await fetch(`${API}/items`);
    setItems(await res.json());
  };

  const fetchVideos = async () => {
    const res = await fetch(`${API}/videos`);
    setVideos(await res.json());
  };

  if (!loggedUser) {
    return (
      <div style={{maxWidth: 400, margin: 'auto', marginTop: 100}}>
        <h2>Shopping App for Kids</h2>
        <form onSubmit={login}>
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} /><br />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} /><br />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{maxWidth: 600, margin: 'auto', marginTop: 40}}>
      <h3>Welcome, {loggedUser.username}!</h3>
      <h4>Shop Items</h4>
      <ul>
        {items.map(item => (
          <li key={item._id}>
            {item.image && <img src={item.image} alt="" width={40} style={{verticalAlign: 'middle'}} />} {item.name} - ${item.price}
          </li>
        ))}
      </ul>
      <h4>Educational Videos</h4>
      <ul>
        {videos.map(video => (
          <li key={video._id}>
            <a href={video.url} target="_blank" rel="noopener noreferrer">{video.title}</a>
          </li>
        ))}
      </ul>
      <div>Points: {loggedUser.points}</div>
    </div>
  );
}

export default App;