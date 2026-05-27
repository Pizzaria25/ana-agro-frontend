import Home from "./pages/Home";
import ChatPage from "./pages/ChatPage";

export default function App() {
  const path = window.location.pathname;

  if (path === "/chat") {
    return <ChatPage />;
  }

  return <Home />;
}