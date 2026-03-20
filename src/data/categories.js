import fruits from "../assets/strawberry.png";
import veggies from "../assets/broccoli.png";
import dairy from "../assets/milk.png";
import meat from "../assets/chicken-breast.png";
import seafood from "../assets/shrimp.png";
import paneer from "../assets/tofu.png";

const categories = [
  {
    id: 1,
    name: "Fresh Fruits",
    items: "30+ items",
    image: fruits,
    badge: "Sweet & Juicy",
    filterKey: "Fruits",
  },
  {
    id: 2,
    name: "Green Veggies",
    items: "40+ items",
    image: veggies,
    badge: "Farm Fresh",
    filterKey: "Vegetables",
  },
  {
    id: 3,
    name: "Dairy & Milk",
    items: "25+ items",
    image: dairy,
    badge: "Everyday Essentials",
    filterKey: "Dairy",
  },
  {
    id: 4,
    name: "Meat Products",
    items: "20+ items",
    image: meat,
    badge: "Premium Cuts",
    filterKey: "Meat",
  },
  {
    id: 5,
    name: "Seafood",
    items: "15+ items",
    image: seafood,
    badge: "Ocean Fresh",
    filterKey: "Seafood",
  },
  {
    id: 6,
    name: "Paneer & Tofu",
    items: "12+ items",
    image: paneer,
    badge: "Protein Rich",
    filterKey: "Dairy", // ya "Veg Protein" future me
  },
];

export default categories;
