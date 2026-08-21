const IngredientCard = ({ ingredient, selected, onToggle }) => {
  return (
    <div
      className={`ingredient-card ${
        selected ? "selected" : ""
      }`}
      onClick={() => onToggle(ingredient)}
    >

      <img
        src={ingredient.image}
        alt={ingredient.tname}
      />

      <div className="ingredient-card-content">

        <h3>{ingredient.tname}</h3>

        <p>₹{ingredient.price}</p>

        <button type="button">
          {selected ? "✓ Added" : "+ Add"}
        </button>

      </div>

    </div>
  );
};

export default IngredientCard;