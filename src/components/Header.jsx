import { useTheme } from "../context/ThemeContext";
import { IoMoonOutline, IoMoonSharp } from "react-icons/io5";

const Header = () => {
  const { dark, toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-[#2b3945] shadow">
 
      <div className="px-4 sm:px-6 lg:px-20 py-6 flex justify-between items-center">
        <h1 className="font-extrabold text-lg text-[#111517] dark:text-white">
          Where in the world?
        </h1>

        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 font-semibold text-[#111517] dark:text-white"
        >
          {dark ? <IoMoonSharp size={18} /> : <IoMoonOutline size={18} />}
          Dark Mode
        </button>
      </div>
    </header>
  );
};

export default Header;
