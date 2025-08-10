import { useEffect, useState } from 'react';
import { fetchRecipes, searchRecipes } from '../api/spoonacular';
import { Link } from 'react-router-dom';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecipes()
      .then(setRecipes)
      .catch(() => setError('Failed to load recipes.'));
  }, []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      const data = await searchRecipes(searchQuery);
      setRecipes(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch search results.');
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen text-white py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Recipe Book</h2>

        {/* Search Input */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name or ingredient..."
            className="w-full sm:w-2/3 px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white"
          />
          <button
            onClick={handleSearch}
            className="bg-green-600 hover:bg-green-700 transition px-4 py-2 rounded text-white font-medium"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* Recipe Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mt-4">
          {recipes.map(recipe => (
            <Link
              key={recipe.id}
              to={`/recipe/${recipe.id}`}
              className="bg-gray-800 hover:bg-gray-700 transition duration-200 rounded-lg shadow-md overflow-hidden transform hover:scale-105"
            >
              <div className="relative h-28 md:h-32">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2">
                <h3 className="text-sm font-semibold truncate">{recipe.title}</h3>
                {recipe.summary && (
                  <p className="text-xs text-gray-400 line-clamp-2 mt-1">
                    {recipe.summary.replace(/<[^>]+>/g, '')}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
