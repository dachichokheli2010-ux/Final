import { FaPlay } from "react-icons/fa";
import MeaningSection from "./MeaningSection";

function WordInfo({ data }) {
  const playAudio = () => {
    const audio = data.phonetics.find(
      (item) => item.audio
    )?.audio;

    if (audio) {
      new Audio(audio).play();
    }
  };

  return (
    <div className="word-card">
      <div className="word-top">
        <div>
          <h1>{data.word}</h1>

          <p className="phonetic">
            {data.phonetic}
          </p>
        </div>

        <button
          className="play-btn"
          onClick={playAudio}
        >
          <FaPlay />
        </button>
      </div>

      {data.meanings.map(
        (meaning, index) => (
          <MeaningSection
            key={index}
            meaning={meaning}
          />
        )
      )}

      {data.sourceUrls && (
        <div className="source">
          <span>Source</span>

          <a
            href={data.sourceUrls[0]}
            target="_blank"
            rel="noreferrer"
          >
            {data.sourceUrls[0]}
          </a>
        </div>
      )}
    </div>
  );
}

export default WordInfo;