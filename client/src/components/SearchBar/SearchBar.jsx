import "./SearchBar.css";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search Products..."
      />

      <button>Search</button>
    </div>
  );
}