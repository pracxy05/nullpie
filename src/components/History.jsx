import React, { useState, useEffect } from "react";

const History = () => {
  const [logs, setLogs] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('logs')) || [];
    setLogs(savedLogs);
  }, []);

  const handleDateChange = (e) => {
    const date = new Date(e.target.value).toLocaleDateString('en-GB');
    setSelectedDate(date);
    const log = logs.find(log => log.date === date);
    setSelectedLog(log);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>📅 Select Date</h1>
      <input 
        type="date" 
        onChange={handleDateChange}
        style={{ margin: '1rem 0', padding: '0.5rem' }}
      />
      {selectedLog ? (
        <div style={{ marginTop: '2rem' }}>
          <h2>🏋️‍♂️ Weight: {selectedLog.weight} kg</h2>
          <h2>📝 Journal:</h2>
          <p style={{ whiteSpace: 'pre-wrap' }}>{selectedLog.journal}</p>
        </div>
      ) : (
        selectedDate && <p>No log found for {selectedDate}</p>
      )}
    </div>
  );
};

export default History;
