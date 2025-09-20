import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Input from "./Input";
import { addSelectedUser } from "../Store/chatRoomSlice";
import Settings from "../Pages/Settings";

export default function Navbar() {
  const [input, setInput] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  const dispatch = useDispatch();
  const chats = useSelector((state) => state.chat);

  const handleInput = (event) => {
    const value = event.target.value;
    setInput(value);

    const updatedUsers = chats.filter((element) =>
      element.user.startsWith(value),
    );

    console.log(updatedUsers);
    setFilteredUsers(updatedUsers);
  };

  const handleUserSelected = (event, ind) => {
    let getUser;
    if (event.key === "Enter") {
      getUser = chats.filter((element) => {
        if (element.user === input) return element;
      });
      setInput("");
      setFilteredUsers([]);
      dispatch(addSelectedUser(getUser[0]));
    }
  };

  const handleDropDownUserSelected = (ind) => {
    const getUsers = filteredUsers.filter((element) => element.id === ind);
    setInput("");
    setFilteredUsers([]);
    dispatch(addSelectedUser(getUsers[0]));
  };

  return (
    <div className="flex h-full items-center justify-between px-5 text-2xl">
      <section className="font-semibold">Talkin'</section>

      <section>
        <Input
          placed="navbar"
          placeholder="Search..."
          onChange={(event) => handleInput(event)}
          value={input}
          onKeyDown={(event) => {
            handleUserSelected(event);
          }}
        />
        {input && filteredUsers?.length > 0 && (
          <div className="fixed z-10 mt-1 flex w-[500px] flex-col gap-2 rounded-md bg-gray-300 p-2 dark:bg-gray-600 dark:text-white">
            {filteredUsers.map((element) => (
              <p
                className="cursor-pointer rounded-md p-2 text-sm font-semibold hover:bg-white dark:hover:bg-gray-900"
                key={element.id}
                onClick={() => handleDropDownUserSelected(element.id)}
              >
                {element.user}
              </p>
            ))}
          </div>
        )}
      </section>

      <Settings />
    </div>
  );
}
