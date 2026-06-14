function NotFound() {
  return (
    <div className="not-found">
      <div className="emoji">
        😕
      </div>

      <h2>
        No Definitions Found
      </h2>

      <p>
        Sorry pal, we couldn't find
        definitions for the word
        you were looking for.
      </p>

      <p>
        You can try searching for
        another word or check the
        spelling.
      </p>
    </div>
  );
}

export default NotFound;