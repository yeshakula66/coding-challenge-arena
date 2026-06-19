import { useRef } from 'react';

/**
 * RUBRIC CONCEPT: Uncontrolled Components (useRef)
 * The input's value is read directly from the DOM via a ref
 * instead of being mirrored in React state.
 */
export default function SearchBar({ onSearch }) {
  const inputRef = useRef(null);

  function handleSearchClick() {
    const term = inputRef.current.value.trim().toLowerCase();
    onSearch(term);
  }

  function handleFocusClick() {
    inputRef.current.focus();
  }

  function handleClearClick() {
    inputRef.current.value = '';
    inputRef.current.focus();
    onSearch('');
  }

  return (
    <div className="search-bar">
      <input
        ref={inputRef}
        type="text"
        placeholder="Quick search challenges..."
        onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
      />
      <button type="button" onClick={handleSearchClick}>Search</button>
      <button type="button" onClick={handleFocusClick}>Focus</button>
      <button type="button" onClick={handleClearClick}>Clear</button>
    </div>
  );
}
