import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { themeContext } from "../Hooks/themeContext";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import NightlightOutlinedIcon from "@mui/icons-material/NightlightOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import toast from "react-hot-toast";

export default function Settings() {
  const navigate = useNavigate();
  const { isDarkMode, setIsDarkMode } = useContext(themeContext);

  const handleNavigateLogin = () => {
    navigate("/login");
    toast.success("Logged out successfully.");
  };

  const handleTheme = () => {
    setIsDarkMode((isDarkMode) => !isDarkMode);
  };

  return (
    <div>
      <section className="hidden items-center gap-5 sm:flex">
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
        <AccountCircleOutlinedIcon
          fontSize="large"
          className="cursor-pointer"
          onClick={() => {
            handleNavigateLogin();
          }}
        />
      </section>
    </div>
  );
}
