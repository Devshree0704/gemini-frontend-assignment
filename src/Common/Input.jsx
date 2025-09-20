export default function Input({
  placed,
  placeholder,
  value,
  onChange,
  onKeyDown,
  autoFocus,
}) {
  const placedStyle = function () {
    switch (placed) {
      case "navbar": {
        return "w-[200px] rounded-full bg-gray-300 px-3 py-2 text-sm font-semibold dark:bg-white dark:text-black sm:w-[300px] md:w-[500px]";
      }
      case "chats": {
        return "mt-[-12px] rounded-full bg-blue-200 px-3 py-1 text-sm dark:bg-white dark:text-black";
      }
      case "chatRoom": {
        return "text-basic w-[80%] rounded-full bg-gray-400 px-3 py-1 dark:bg-white dark:text-black dark-text-black";
      }
    }
  };

  const inputStyle = placedStyle();
  return (
    <input
      type="textbox"
      className={inputStyle}
      // className="w-[500px] rounded-full bg-green-500 px-3 py-2 text-sm font-semibold"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      autoFocus={autoFocus}
    />
  );
}
