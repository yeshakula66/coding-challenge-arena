/**
 * RUBRIC CONCEPT: Search and Filters (Presenter)
 */
export default function Filters({ difficulty, category, categories, onDifficultyChange, onCategoryChange }) {
  return (
    <div className="filters">
      <select value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)}>
        <option value="All">All Difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>

      <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
        <option value="All">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
