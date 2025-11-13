export default function SearchBar() {
  return (
    <form className="search-bar">
      <input
        className="search-bar__input"
        type="text"
      />
      <button
        className="search-bar__button"
        type="submit"
      >
        Найти
      </button>
    </form>
  );
}
