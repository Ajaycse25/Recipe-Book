import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchRecipeDetails } from '../api/spoonacular';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecipeDetails(id)
      .then(setRecipe)
      .catch(() => setError('Failed to load recipe details.'));
  }, [id]);

  if (error) return <p className="text-red-500 p-4">{error}</p>;
  if (!recipe) return <p className="text-gray-300 p-4">Loading...</p>;

  return (
    <div className="bg-gray-950 min-h-screen text-white p-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">{recipe.title}</h2>

        {/* Image with stylized effects */}
        <div className="flex justify-center mb-8">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="rounded-xl shadow-2xl border border-gray-800 max-h-[400px] object-cover w-full sm:w-4/5"
          />
        </div>

        {/* Ingredients Section */}
        <section className="mb-8">
          <h3 className="text-2xl font-semibold mb-3 border-b border-gray-700 pb-2 text-green-400">🧂 Ingredients</h3>
          <ul className="list-disc list-inside text-gray-300 space-y-1 ml-2 pl-2">
            {recipe.extendedIngredients.map(ing => (
              <li key={ing.id} className="hover:text-white transition">
                <span className="text-sm sm:text-base">{ing.original}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Instructions Section */}
        <section>
          <h3 className="text-2xl font-semibold mb-3 border-b border-gray-700 pb-2 text-yellow-400">📋 Instructions</h3>
          {recipe.instructions ? (
            <div
              className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: recipe.instructions }}
            />
          ) : (
            <p className="text-gray-400 italic">No instructions available.</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default RecipeDetails;
