import banana from "../assets/banana.png";
import pineapple from "../assets/pineapple.png";
import strawberry from "../assets/strawberry.png";
import broccoli from "../assets/broccoli.png";
import cabbage from "../assets/cabbage.png";
import capsicum from "../assets/capsicum.png";
import eggplant from "../assets/eggplant.png";
import milk from "../assets/milk.png";
import cheese from "../assets/cheese.png";
import sliceCheese from "../assets/slice-cheese.png";
import ricotta from "../assets/ricotta-cheese.png";
import yogurt from "../assets/yogurt.png";
import condensedMilk from "../assets/condensed-milk.png";
import butter from "../assets/butter.png";
import chicken from "../assets/chicken-breast.png";
import beef from "../assets/beef.png";
import salmon from "../assets/salmon.png";
import shrimp from "../assets/shrimp.png";
import tofu from "../assets/tofu.png";

const products = [
  // FRUITS
  {
    id: 1,
    name: "Banana",
    category: "Fruits",
    price: "₹40 / dozen",
    priceValue: 40,
    image: banana,
  },
  {
    id: 2,
    name: "Pineapple",
    category: "Fruits",
    price: "₹90 / piece",
    priceValue: 90,
    image: pineapple,
  },
  {
    id: 3,
    name: "Strawberry",
    category: "Fruits",
    price: "₹120 / box",
    priceValue: 120,
    image: strawberry,
  },

  // VEGETABLES
  {
    id: 4,
    name: "Broccoli",
    category: "Vegetables",
    price: "₹60 / kg",
    priceValue: 60,
    image: broccoli,
  },
  {
    id: 5,
    name: "Cabbage",
    category: "Vegetables",
    price: "₹30 / piece",
    priceValue: 30,
    image: cabbage,
  },
  {
    id: 6,
    name: "Capsicum",
    category: "Vegetables",
    price: "₹80 / kg",
    priceValue: 80,
    image: capsicum,
  },
  {
    id: 7,
    name: "Eggplant",
    category: "Vegetables",
    price: "₹50 / kg",
    priceValue: 50,
    image: eggplant,
  },

  // DAIRY
  {
    id: 8,
    name: "Fresh Milk",
    category: "Dairy",
    price: "₹55 / liter",
    priceValue: 55,
    image: milk,
  },
  {
    id: 9,
    name: "Cheddar Cheese",
    category: "Dairy",
    price: "₹120 / pack",
    priceValue: 120,
    image: cheese,
  },
  {
    id: 10,
    name: "Slice Cheese",
    category: "Dairy",
    price: "₹80 / pack",
    priceValue: 80,
    image: sliceCheese,
  },
  {
    id: 11,
    name: "Ricotta Cheese",
    category: "Dairy",
    price: "₹150 / box",
    priceValue: 150,
    image: ricotta,
  },
  {
    id: 12,
    name: "Yogurt",
    category: "Dairy",
    price: "₹40 / cup",
    priceValue: 40,
    image: yogurt,
  },
  {
    id: 13,
    name: "Condensed Milk",
    category: "Dairy",
    price: "₹60 / tin",
    priceValue: 60,
    image: condensedMilk,
  },
  {
    id: 14,
    name: "Butter",
    category: "Dairy",
    price: "₹45 / pack",
    priceValue: 45,
    image: butter,
  },

  // MEAT & SEAFOOD
  {
    id: 15,
    name: "Chicken Breast",
    category: "Meat",
    price: "₹180 / kg",
    priceValue: 180,
    image: chicken,
  },
  {
    id: 16,
    name: "Fresh Beef",
    category: "Meat",
    price: "₹350 / kg",
    priceValue: 350,
    image: beef,
  },
  {
    id: 17,
    name: "Salmon Fish",
    category: "Seafood",
    price: "₹600 / kg",
    priceValue: 600,
    image: salmon,
  },
  {
    id: 18,
    name: "Shrimp",
    category: "Seafood",
    price: "₹450 / kg",
    priceValue: 450,
    image: shrimp,
  },

  // OTHERS
  {
    id: 19,
    name: "Paneer / Tofu",
    category: "Dairy",
    price: "₹80 / pack",
    priceValue: 80,
    image: tofu,
  },
];

export default products;
