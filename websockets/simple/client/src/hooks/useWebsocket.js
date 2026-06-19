import { useEffect, useRef, useState } from "react";

export const WEBSOCKET_STATUS = {
  CONNECTING: "connecting",
  DISCONNECTED: "disconnected",
  CONNECTED: "connected",
  ERROR: "error",
};

export const useWebsocket = (url) => {
  // we are using a ref here to store the state of the
  // connection since it will not re-render and will
  // preserve whatever connection we have between renders
  const ws = useRef(null);
  const [status, setStatus] = useState(WEBSOCKET_STATUS.CONNECTING);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    ws.current = new WebSocket(url);
    // https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
    // these properties are defined in the websocket spec

    // open event is fired when a connection with the websocket server is opened
    ws.current.onopen = () => setStatus(WEBSOCKET_STATUS.CONNECTED);
    ws.current.onclose = () => setStatus(WEBSOCKET_STATUS.DISCONNECTED);
    ws.current.onerror = () => setStatus(WEBSOCKET_STATUS.error);
    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    // close the connection on clean up
    return () => ws.current?.close();
  }, [url]);

  const sendMsg = (msg) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(msg);
    }
  };

  return { messages, status, sendMsg };
};
