import Navbar from "../Common/Navbar";
import BottomNav from "./BottomNav";
import ChatRoom from "./ChatRoom";
import Chats from "./Chats";
import { useState } from "react";

export default function Dashboard() {
  const [showChats, setShowChats] = useState(false);

  const handleShowChat = () => {
    setShowChats((chats) => !chats);
  };
  return (
    <div className="grid h-screen grid-rows-[5rem_1fr_3rem] overflow-y-hidden sm:grid-rows-[5rem_1fr]">
      <section className="w-full border-b-2 border-gray-500 bg-white dark:border-white dark:bg-gray-500 dark:text-gray-100">
        <Navbar />
      </section>
      <section className="hidden sm:grid sm:grid-cols-[15rem_1fr]">
        <Chats />
        <ChatRoom />
      </section>

      <section className="block sm:hidden">
        {showChats ? <Chats handleShowChat={handleShowChat} /> : <ChatRoom />}
      </section>

      <footer className="block border-t-2 border-gray-500 bg-white sm:hidden dark:border-white">
        <BottomNav handleShowChat={handleShowChat} />
      </footer>
    </div>
  );
}
