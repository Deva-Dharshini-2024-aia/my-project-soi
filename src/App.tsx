// src/App.tsx
import React from "react";
import useThingSpeakData from "./hooks/useThingSpeakData";

function App() {
  // 🔹 Replace with your own ThingSpeak details
  const CHANNEL_ID = 3267422; // Example ID
  const READ_API_KEY = "ZDDDXO1EK1HZ9ZXD"; // Example key

  const { data, isLive, error } = useThingSpeakData(CHANNEL_ID, READ_API_KEY);

  if (error) return <h2>Error: {error.message}</h2>;
  if (!data) return <h2>Loading data...</h2>;

  const feed = data.feeds?.[0];

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>💓 Smart Healthcare Monitoring</h1>
      <p>Status: {isLive ? "🟢 Live" : "⚪ Offline"}</p>
      <h3>📊 Latest Readings:</h3>
      <p>🌡️ Temperature: {feed?.field1} °C</p>
      <p>🩸 SpO₂: {feed?.field2} %</p>
      <p>❤️ Heart Rate: {feed?.field3} bpm</p>
      <p>⏱️ Updated At: {feed?.created_at}</p>
    </div>
  );
}

export default App;