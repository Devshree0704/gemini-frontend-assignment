export default function Button({ children, onClick, placed, type, disabled }) {
  const placedStyle = function () {
    switch (placed) {
      case "otpButton": {
        return "cursor-pointer rounded-lg bg-green-600 shadow-md transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 px-2 py-1";
      }
      case "loginButton": {
        return "mt-10 flex cursor-pointer rounded-lg bg-gray-50 px-3 py-2 shadow-md active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";
      }
      default: {
        return "w-[10rem] cursor-pointer space-x-2 rounded-full bg-white px-3 py-2 dark:bg-gray-500 dark:text-white";
      }
    }
  };

  const buttonStyle = placedStyle();
  return (
    <button
      onClick={onClick}
      className={buttonStyle}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
