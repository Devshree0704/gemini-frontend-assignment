import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useSelector } from "react-redux";

export default function ChatRoomNav() {
  const selectedUser = useSelector((state) => state.chatRoom.selectedUser);

  return (
    <nav className="flex items-center gap-1 border-b-2 border-gray-500 bg-white pl-3">
      <AccountCircleIcon fontSize="large" />
      <span>{selectedUser.user}</span>
    </nav>
  );
}
