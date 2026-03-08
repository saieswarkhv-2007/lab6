import React, { useEffect, useState, useRef } from "react";
import ProductList from "../components/ProductList";
import Skeleton from "../components/Skeleton";

const API_URL = "https://dummyjson.com/products";

/* Closure to track fetch attempts */
function createFetchTracker() {
  let attempts = 0;
  let lastFetchTime = null;

  return function () {
    attempts++;
    lastFetchTime = new Date();
    console.log("Fetch Attempts:", attempts);
    console.log("Last Fetch:", lastFetchTime);
  };
}

const trackFetch = createFetchTracker();

/* In-memory cache */
let cache = null;

const ProductContainer = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const requestId = useRef(0);

  const fetchProducts = async () => {

    const currentRequest = ++requestId.current;

    setLoading(true);

    trackFetch();

    /* return cached data if available */
    if (cache) {
      setProducts(cache);
      setLoading(false);
      return;
    }

    const response = await fetch(API_URL);
    const data = await response.json();

    cache = data.products;

    /* prevent stale state */
    if (currentRequest !== requestId.current) return;

    setProducts(data.products);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <Skeleton />;

  return <ProductList products={products} />;
};

export default ProductContainer;