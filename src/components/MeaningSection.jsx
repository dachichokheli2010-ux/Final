function MeaningSection({ meaning }) {
  return (
    <div className="meaning-section">
      <div className="meaning-header">
        <h3>{meaning.partOfSpeech}</h3>
        <div className="line"></div>
      </div>

      <p className="meaning-title">
        Meaning
      </p>

      <ul className="definitions">
        {meaning.definitions.map(
          (def, index) => (
            <li key={index}>
              {def.definition}

              {def.example && (
                <p className="example">
                  "{def.example}"
                </p>
              )}
            </li>
          )
        )}
      </ul>

      {meaning.synonyms &&
        meaning.synonyms.length > 0 && (
          <div className="synonyms">
            <span>Synonyms</span>

            {meaning.synonyms
              .slice(0, 5)
              .map((synonym) => (
                <strong key={synonym}>
                  {synonym}
                </strong>
              ))}
          </div>
        )}
    </div>
  );
}

export default MeaningSection;