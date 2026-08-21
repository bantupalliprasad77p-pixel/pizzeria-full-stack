import { useEffect, useState } from "react";
import axios from "axios";

import PizzaCard from "../components/PizzaCard";

const OrderPizza = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/api/pizzas"
        );

        setPizzas(response.data);
      } catch (err) {
        console.error(err);

        setError("Unable to load pizzas.");
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        Loading pizzas...
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        {error}
      </div>
    );
  }

  return (
    <div className="order-page">

      <div className="order-header">

        <h1>Order Pizza</h1>

        <p>
          Choose your favorite pizza and enjoy
          freshly prepared deliciousness.
        </p>

      </div>

      <div className="pizza-grid">

        {pizzas.map((pizza) => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
          />
        ))}

      </div>

    </div>
  );
};

export default OrderPizza;