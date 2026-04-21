import { useEffect, useState } from "react";

export default function useProducts() {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch(
          "https://dummyjson.com/products?limit=100"
        );

        const data = await res.json();

        setAllProducts(data.products);
        setProducts(data.products);

        // extract categories
        const uniqueCategories = [
          "all",
          ...new Set(data.products.map((p) => p.category)),
        ];

        setCategories(uniqueCategories);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // filtering logic
  useEffect(() => {
    let filtered = [...allProducts];

    // search filter
    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) => p.category === selectedCategory
      );
    }

    // price filter
    filtered = filtered.filter((p) => p.price <= priceRange);

    // sorting
    if (sortBy === "low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    setProducts(filtered);
  }, [search, selectedCategory, priceRange, sortBy, allProducts]);

  return {
    products,
    categories,
    loading,
    error,
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
  };
}