function LaptopCard({
  laptop,
  addToCart,
  addFavorite,
  deleteLaptop,
}) {
  return (
    <div className="card">
      <img
        src={laptop.image}
        alt={laptop.name}
      />

      <h2>{laptop.name}</h2>

      <p><b>Brand:</b> {laptop.brand}</p>
      <p><b>Processor:</b> {laptop.processor}</p>
      <p><b>RAM:</b> {laptop.ram}</p>
      <p><b>Storage:</b> {laptop.storage}</p>
      <p><b>Price:</b> ₹{laptop.price}</p>
      <p><b>Rating:</b> ⭐ {laptop.rating}</p>

      <button
        className="cartBtn"
        onClick={() =>
          addToCart(laptop.price)
        }
      >
        Add To Cart
      </button>

      <button
        className="favBtn"
        onClick={addFavorite}
      >
        ❤️ Favorite
      </button>

      <button
        className="deleteBtn"
        onClick={() =>
          deleteLaptop(laptop.id)
        }
      >
        Delete
      </button>
    </div>
  );
}

export default LaptopCard;