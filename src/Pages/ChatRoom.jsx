import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { continueChat } from "../Store/chatSlice";
import { addSelectedUser } from "../Store/chatRoomSlice";
import NewChat from "./NewChat";
import ChatRoomNav from "./ChatRoomNav";
import { SyncLoader } from "react-spinners";
import Input from "../Common/Input";

export default function ChatRoom() {
  const [input, setInput] = useState("");
  const [showLoader, setShowLoader] = useState(false);
  const dispatch = useDispatch();

  const userChats = useSelector((state) => state.chatRoom.selectedUser);
  const chats = useSelector((state) => state.chat);

  const handleInput = (event) => {
    setInput(event.target.value);
  };

  const handleEnter = (event) => {
    const newChat = {
      id: Date.now(),
      type: "text",
      prompt: input,
    };

    const updatedChat = chats.map((element) =>
      element.id == userChats.id
        ? { ...element, chats: [...element.chats, newChat] }
        : element,
    );

    const updatedUserChat = updatedChat.find(
      (chat) => chat.id === userChats.id,
    );

    if (event.key === "Enter") {
      if (!input) return;
      dispatch(continueChat(updatedChat));
      dispatch(addSelectedUser(updatedUserChat));
      setInput("");
      setShowLoader(true);
      setTimeout(() => {
        setShowLoader(false);
      }, 5000);
    }
  };

  return (
    <div className="h-full w-full bg-blue-50 dark:bg-gray-800">
      {!userChats ? (
        <NewChat />
      ) : (
        <div className="grid h-full grid-rows-[3rem_1fr_3rem]">
          <ChatRoomNav />
          <div className="mt-10 mb-7 overflow-y-auto px-7 pb-10">
            <div className="flex flex-col items-end gap-5">
              {userChats?.chats?.map((element) => {
                const hours =
                  new Date(element.id).getHours() < 10
                    ? `0${new Date(element.id).getHours()}`
                    : new Date(element.id).getHours();
                const minutes =
                  new Date(element.id).getMinutes() < 10
                    ? `0${new Date(element.id).getMinutes()}`
                    : `${new Date(element.id).getMinutes()}`;
                const timeStamp = `${hours} : ${minutes}`;
                return (
                  <p key={element.id} className="flex items-center gap-2">
                    <span className="rounded-full bg-gray-300 px-2 py-1">
                      {element.prompt}
                    </span>
                    <sub className="dark:text-blue-50">{timeStamp}</sub>
                  </p>
                );
              })}
            </div>
            {showLoader && <SyncLoader size={10} />}
          </div>

          <section className="mb-2 flex w-full items-center justify-center">
            <Input
              type="text"
              placeholder="Type here..."
              placed="chatRoom"
              onChange={(event) => handleInput(event)}
              value={input}
              onKeyDown={(event) => {
                handleEnter(event);
              }}
            />
          </section>
        </div>
      )}
    </div>
  );
}
