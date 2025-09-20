import AddIcon from "@mui/icons-material/Add";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import Button from "../Common/Button";
import { addChat, removeChat } from "../Store/chatSlice";
import { addSelectedUser } from "../Store/chatRoomSlice";
import { useSelector, useDispatch } from "react-redux";
import Input from "../Common/Input";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Chats({ handleShowChat }) {
  const dispatch = useDispatch();
  const [showInput, setShowInput] = useState(false);
  const [useName, setUserName] = useState("");

  const chats = useSelector((state) => state.chat);
  const userChats = useSelector((state) => state.chatRoom.selectedUser);

  const addNewChat = () => {
    setShowInput(true);
  };

  const handleUserName = (event) => {
    setUserName(event.target.value);
  };

  const handleEnter = (event) => {
    const newUser = {
      id: Date.now(),
      user: useName,
      chats: [],
    };

    if (event.key === "Enter") {
      if (!useName) return;
      dispatch(addChat(newUser));
      setUserName("");
      setShowInput(false);
      toast.success("New chat created.");
    }
  };

  const handleRemoveChat = (ind, event) => {
    event.stopPropagation();
    dispatch(removeChat(ind));
    toast.success("Chat deleted sucessfully.");
    if (ind === userChats.id) {
      dispatch(addSelectedUser(null));
    }
  };

  const handleSelectedUser = (chatInfo) => {
    dispatch(addSelectedUser(chatInfo));
    handleShowChat();
  };

  return (
    <div className="flex h-full flex-col items-center gap-5 overflow-y-auto border-gray-500 bg-gray-200 px-2 pt-2 pb-5 sm:border-r-2 dark:border-white dark:bg-gray-700 dark:text-gray-50">
      <h3 className="text-lg font-semibold">Chats</h3>
      <Button onClick={addNewChat} section="chats">
        <AddIcon />
        <span>New Chat</span>
      </Button>
      {showInput && (
        <Input
          placeholder="Add user name..."
          placed="chats"
          value={useName}
          onChange={(event) => {
            handleUserName(event);
          }}
          onKeyDown={(event) => handleEnter(event)}
          autoFocus
        />
      )}
      <section className="flex w-[85%] flex-col gap-3 px-2 py-1">
        {chats?.map((chat) => {
          return (
            <section
              key={chat.id}
              className="dark-text-gray-50 relative flex w-full cursor-pointer items-center rounded-full bg-gray-400 hover:bg-gray-500 hover:text-gray-100 dark:bg-blue-50 dark:text-black"
              onClick={() => {
                handleSelectedUser(chat);
              }}
            >
              <AccountCircleIcon fontSize="large" />
              <section>
                <span className="pl-2 text-xs font-bold">{chat.user}</span>
              </section>
              <span
                className="absolute right-3 hover:text-red-700"
                onClick={(event) => handleRemoveChat(chat.id, event)}
              >
                <DeleteForeverOutlinedIcon />
              </span>
            </section>
          );
        })}
      </section>
    </div>
  );
}
