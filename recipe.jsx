import React, { useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      .then((res) => res.json())
      .then((data) => setRecipes(data.meals || []));
  };

  return (
    <div>
      <h1>Recipe Finder</h1>

      <input
        type="text"
        placeholder="Enter recipe name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchRecipes}>Search</button>

      {recipes.map((r) => (
        <div key={r.idMeal}>
          <h3>{r.strMeal}</h3>
          <img src={r.strMealThumb} alt={r.strMeal} width="250" />
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
recipe