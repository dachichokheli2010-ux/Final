import { useState } from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) {
      setError(
        "Whoops, can't be empty..."
      );
      return;
    }

    setError("");
    onSearch(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <>
      <div
        className={`search ${
          error ? "error-border" : ""
        }`}
      >
        <input
          type="text"
          placeholder="Search for any word..."
          value={value}
          onChange={(e) =>
            setValue(e.target.value)
          }
          onKeyDown={handleKeyDown}
        />

        <button
          onClick={handleSubmit}
        >
          <FaSearch />
        </button>
      </div>

      {error && (
        <p className="error">
          {error}
        </p>
      )}
    </>
  );
}

export default SearchBar;