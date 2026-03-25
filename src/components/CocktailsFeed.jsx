import React from 'react';
import useFetch from '../hooks/useFetch';

const CocktailsFeed = () => {
  const { data, isLoading, error } = useFetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita');

  if (isLoading) {
    return (
      <div className="loader-container">
        <div className="radar"></div>
        <p style={{ marginTop: '20px', color: 'var(--neon-green)' }}>SCANNING DATABASE... SYSTEM INITIALIZING</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-glitch">
        CRITICAL FAILURE: {error}
        <br />
        ACCESS DENIED / DATA CORRUPTED
      </div>
    );
  }

  const cocktails = data?.drinks || [];

  return (
    <div className="cocktail-grid">
      {cocktails.map((drink) => (
        <div key={drink.idDrink} className="cocktail-card">
          <img src={drink.strDrinkThumb} alt={drink.strDrink} className="cocktail-image" />
          <h3 className="cocktail-name">{drink.strDrink}</h3>
          <div style={{ marginTop: '10px', fontSize: '0.8rem', opacity: 0.7 }}>
            ID: {drink.idDrink} | COMPOUND_STABLE
          </div>
        </div>
      ))}
    </div>
  );
};

export default CocktailsFeed;
