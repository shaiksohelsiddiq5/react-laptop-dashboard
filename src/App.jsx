import { useState } from "react";
import "./App.css";
import LaptopCard from "./components/LaptopCard";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartValue, setCartValue] = useState(0);
  const [favorites, setFavorites] = useState(0);

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");

  const [laptops, setLaptops] = useState([
    {
      id: 1,
      name: "MacBook Air M4",
      brand: "Apple",
      processor: "Apple M4",
      ram: "16GB",
      storage: "512GB SSD",
      price: 114900,
      rating: 4.8,
      image: "https://images.pexels.com/photos/18105/pexels-photo.jpg"  
    },
    {
      id: 2,
      name: "Dell XPS 13",
      brand: "Dell",
      processor: "Intel Core Ultra 7",
      ram: "16GB",
      storage: "1TB SSD",
      price: 129999,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
      id: 3,
      name: "HP Spectre x360",
      brand: "HP",
      processor: "Intel i7",
      ram: "32GB",
      storage: "1TB SSD",
      price: 139999,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600"
    },
    
    {
      id: 4,
      name: "ASUS ROG Zephyrus",
      brand: "ASUS",
      processor: "Ryzen 9",
      ram: "32GB",
      storage: "2TB SSD",
      price: 159999,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600"
    },
    {
      id: 5,
      name: "Acer Predator",
      brand: "Acer",
      processor: "Intel i9",
      ram: "32GB",
      storage: "1TB SSD",
      price: 149999,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
    }
  ]);

  const addToCart = (price) => {
    setCartCount(cartCount + 1);
    setCartValue(cartValue + price);
  };

  const addFavorite = () => {
    setFavorites(favorites + 1);
  };

  const deleteLaptop = (id) => {
    setLaptops(laptops.filter((lap) => lap.id !== id));
  };

  const addLaptop = () => {
    if (!name || !brand || !price) return;

    const newLaptop = {
      id: Date.now(),
      name,
      brand,
      processor: "Intel i5",
      ram: "8GB",
      storage: "512GB SSD",
      price: Number(price),
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    };

    setLaptops([...laptops, newLaptop]);

    setName("");
    setBrand("");
    setPrice("");
  };

  const filteredLaptops = laptops.filter((lap) =>
    lap.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container dark">
      <h1>💻 Laptop Store Dashboard</h1>

      <div className="stats">
        <div className="box">
          <h2>{laptops.length}</h2>
          <p>Total Laptops</p>
        </div>

        <div className="box">
          <h2>{cartCount}</h2>
          <p>Cart Items</p>
        </div>

        <div className="box">
          <h2>{favorites}</h2>
          <p>Favorites</p>
        </div>

        <div className="box">
          <h2>₹{cartValue}</h2>
          <p>Total Price</p>
        </div>
      </div>

      <input
        className="search"
        placeholder="Search Laptop..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="form">
        <input
          placeholder="Laptop Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={addLaptop}>
          Add Laptop
        </button>
      </div>

      <div className="grid">
        {filteredLaptops.map((laptop) => (
          <LaptopCard
            key={laptop.id}
            laptop={laptop}
            addToCart={addToCart}
            addFavorite={addFavorite}
            deleteLaptop={deleteLaptop}
          />
        ))}
      </div>
    </div>
  );
}