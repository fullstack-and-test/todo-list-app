import "./SearchBar.css";
export default function SearchBar({ searchTerm, onChange }) {
  const handleClear = () => onChange("");

  return (
    <div className="search-container">
      <div className="search-row">
        <input
          className="search-input"
          name="search"
          type="text"
          placeholder="Пошук завдань..."
          value={searchTerm}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {searchTerm ? (
          <button type="button" className="search-clear" onClick={handleClear}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="delete-icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        ) : (
          <button className="search-icon">🔍</button>
        )}
      </div>
    </div>
  );
}
