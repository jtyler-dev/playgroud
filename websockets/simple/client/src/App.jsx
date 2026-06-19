import "./App.css";
import { useWebsocket } from "./hooks/useWebsocket";

function App() {
  const { status, messages } = useWebsocket("ws://localhost:8080");
  return (
    <div>
      <div>connection status: {status}</div>
      <div>
        Messages:
        <div>
          {messages.map((data, idx) => {
            return <div key={idx}>{data}</div>;
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
