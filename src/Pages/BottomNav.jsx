import React, { useContext } from "react";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import NightlightOutlinedIcon from "@mui/icons-material/NightlightOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { useNavigate } from "react-router-dom";
import { themeContext } from "../Hooks/themeContext";

export default function BottomNav({ handleShowChat }) {
  const navigate = useNavigate();
  const { isDarkMode, setIsDarkMode } = useContext(themeContext);

  const handleNavigateLogin = () => {
    navigate("/login");
  };

  const handleTheme = () => {
    setIsDarkMode((isDarkMode) => !isDarkMode);
  };

  return (
    <div className="flex h-full items-center justify-between px-10 dark:bg-gray-500 dark:text-gray-100">
      <section>
        <AccountCircleOutlinedIcon
          fontSize="large"
          className="cursor-pointer"
          onClick={() => {
            handleNavigateLogin();
          }}
        />
      </section>

      <section onClick={handleShowChat}>
        <ChatOutlinedIcon />
      </section>

      <section>
        {isDarkMode ? (
          <LightModeOutlinedIcon
            fontSize="medium"
            className="cursor-pointer"
            onClick={handleTheme}
          />
        ) : (
          <NightlightOutlinedIcon
            fontSize="medium"
            className="cursor-pointer"
            onClick={handleTheme}
          />
        )}
      </section>
    </div>
  );
}
