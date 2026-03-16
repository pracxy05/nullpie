import React, { useState, useEffect } from "react";

const Home = () => {
  const [weight, setWeight] = useState('');
  const [journal, setJournal] = useState('');
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('logs')) || [];
    setLogs(savedLogs);
  }, []);

  const handleSave = () => {
    const today = new Date().toLocaleDateString('en-GB'); // e.g. 22/04/2025
    const newEntry = {
      date: today,
      weight,
      journal
    };

    const updatedLogs = [...logs.filter(log => log.date !== today), newEntry]; // Replace today's log if exists
    localStorage.setItem('logs', JSON.stringify(updatedLogs));
    setLogs(updatedLogs);
    alert("Log saved successfully!");
  };

  const handleClearToday = () => {
    const today = new Date().toLocaleDateString('en-GB');
    const updatedLogs = logs.filter(log => log.date !== today);
    localStorage.setItem('logs', JSON.stringify(updatedLogs));
    setLogs(updatedLogs);
    setWeight('');
    setJournal('');
    alert("Today's log cleared!");
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>🏋️‍♂️ Physical Update</h1>
      <input
        type="text"
        placeholder="Enter your weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        style={{ margin: '1rem 0', padding: '0.5rem', width: '100%' }}
      />
      <h1>📝 Journal Entry</h1>
      <textarea
        placeholder="Write about your day..."
        value={journal}
        onChange={(e) => setJournal(e.target.value)}
        style={{ margin: '1rem 0', padding: '0.5rem', width: '100%', height: '200px' }}
      />
      <div style={{ marginTop: '1rem' }}>
        <button
          onClick={handleSave}
          style={{ padding: '0.7rem 2rem', backgroundColor: 'black', color: 'white', border: 'none', cursor: 'pointer', marginRight: '10px' }}
        >
          Save
        </button>
        <button
          onClick={handleClearToday}
          style={{ padding: '0.7rem 2rem', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Clear Today's Log
        </button>
      </div>
    </div>
  );
};

export default Home;
