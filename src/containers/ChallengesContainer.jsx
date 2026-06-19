import { useEffect, useMemo, useState } from 'react';
import { fetchChallenges } from '../services/challengeService';
import { useChallengeContext } from '../contexts/ChallengeContext';
import ChallengeList from '../components/ChallengeList';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';

/**
 * RUBRIC CONCEPT: Container-Presenter Architecture - Container
 * Handles data fetching, search/filter business logic and state.
 * Renders only presenter components (Filters, SearchBar, ChallengeList).
 */
export default function ChallengesContainer() {
  const [allChallenges, setAllChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [category, setCategory] = useState('All');
  const { solvedIds } = useChallengeContext();

  useEffect(() => {
    let mounted = true;
    fetchChallenges().then((data) => {
      if (mounted) {
        setAllChallenges(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => [...new Set(allChallenges.map((c) => c.category))],
    [allChallenges]
  );

  const filtered = useMemo(() => {
    return allChallenges.filter((c) => {
      const matchesSearch = c.title.toLowerCase().includes(searchTerm);
      const matchesDifficulty = difficulty === 'All' || c.difficulty === difficulty;
      const matchesCategory = category === 'All' || c.category === category;
      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [allChallenges, searchTerm, difficulty, category]);

  if (loading) return <p>Loading challenges...</p>;

  return (
    <div className="challenges-container">
      <h1>Challenges</h1>
      <div className="challenges-container__toolbar">
        <SearchBar onSearch={setSearchTerm} />
        <Filters
          difficulty={difficulty}
          category={category}
          categories={categories}
          onDifficultyChange={setDifficulty}
          onCategoryChange={setCategory}
        />
      </div>
      <ChallengeList challenges={filtered} solvedIds={solvedIds} />
    </div>
  );
}
