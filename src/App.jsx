import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WordInfo from "./components/WordInfo";
import NotFound from "./components/NotFound";
import "./App.css";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [font, setFont] = useState("font-sans");
  const [darkMode, setDarkMode] = useState(false);

  const fetchWord = async (searchWord) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${searchWord}`
      );

      if (!res.ok) {
        setData(null);
        setError("not-found");
        return;
      }

      const result = await res.json();
      setData(result[0]);
    } catch (err) {
      setError("not-found");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWord("keyboard");
  }, []);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <div className={`app ${font}`}>
      <div className="container">
        <Header
          font={font}
          setFont={setFont}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <SearchBar onSearch={fetchWord} />

        {loading && (
          <div className="loading">
            Loading...
          </div>
        )}

        {!loading && error === "not-found" && (
          <NotFound />
        )}

        {!loading && data && (
          <WordInfo data={data} />
        )}
      </div>
    </div>
  );
}

export default App;