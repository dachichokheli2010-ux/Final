import { FaBook, FaMoon } from "react-icons/fa";

function Header({ font,setFont,darkMode,setDarkMode,}) {
  return (
    <header className="header">
      <FaBook className="logo" />

      <div className="header-right">
        <select
          value={font}
          onChange={(e) =>
            setFont(e.target.value)
          }
        >
          <option value="font-sans">
            Sans Serif
          </option>

          <option value="font-serif">
            Serif
          </option>

          <option value="font-mono">
            Mono
          </option>
        </select>

        <div className="divider"></div>

        <label className="switch">
    <input
      type="checkbox"
      checked={darkMode}
      onChange={() =>
        setDarkMode(!darkMode)
      }
    />

    <span className="slider"></span>
  </label>

  <FaMoon className="moon-icon" />
      </div>
    </header>
  );
}

export default Header;