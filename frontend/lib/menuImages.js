const DEFAULT_FOOD = "/Butter_Chicken.jpg";

const CATEGORY_IMAGES = {
  indian: "/Butter_Chicken.jpg",
  chinese: "/chicken_fried_rice.jpg",
  "fast food": "/French_Fries.jpg",
  pizza: "/Pepperoni_Pizza.jpg",
  burger: "/veg_burger.jpg",
  shawarma: "/Chicken_Shawarma.jpg",
  beverage: "/cold_coffee.jpg",
  beverages: "/cold_coffee.jpg",
  dessert: "/chocolate_brownie_dessert.jpg",
  italian: "/Pasta_Alfredo.jpg",
  snacks: "/Chicken_Nuggets.jpg",
};

const NAME_IMAGES = {
  "butter chicken": "/Butter_Chicken.jpg",
  "cheese burst pizza": "/Cheese_Burst_Pizza.jpg",
  "chicken biryani": "/Chicken_Biryani.jpg",
  "chicken burger": "/Chicken_Burger.jpg",
  "double patty burger": "/Double_patty_burger.jpg",
  "double patty cheese burger": "/Double_patty_burger.jpg",
  "chicken fried rice": "/chicken_fried_rice.jpg",
  "chicken noodles": "/chicken_noodel.jpg",
  "chicken noodle": "/chicken_noodel.jpg",
  "chicken nuggets": "/Chicken_Nuggets.jpg",
  "chicken shawarma": "/Chicken_Shawarma.jpg",
  "chilli chicken": "/chilli_chicken.jpg",
  "chocolate brownie": "/chocolate_brownie_dessert.jpg",
  "chocolate brownie dessert": "/chocolate_brownie_dessert.jpg",
  "chocolate milkshake": "/chocolate_milkshake.jpg",
  "coca cola": "/cocacola.jpg",
  "coke": "/cocacola.jpg",
  "cold coffee": "/cold_coffee.jpg",
  "farmhouse pizza": "/Farmhouse_Pizza.jpg",
  "french fries": "/French_Fries.jpg",
  "green tea": "/green_tea.jpg",
  "lemon juice": "/lemon_jucie.jpg",
  "mango smoothie": "/mango_smoothie.jpg",
  "mutton biryani": "/Mutton_Biryani.jpg",
  "orange mocktail": "/organe_mocktail.jpg",
  "paneer butter masala": "/Paneer_Butter_Masala.jpg",
  "paneer tikka": "/Paneer_Tikka.jpg",
  "pasta alfredo": "/Pasta_Alfredo.jpg",
  "pepsi": "/pepci.jpg",
  "pepperoni pizza": "/Pepperoni_Pizza.jpg",
  "red velvet cake": "/Red_Velvet_Cake.jpg",
  "strawberry sundae": "/Strawberry_Sundae.jpg",
  "tandoori chicken": "/Tandoori_Chicken.jpg",
  "tiramisu": "/Tiramisu.jpg",
  "vanilla ice cream": "/Vanilla_Ice_Cream.jpg",
  "veg burger": "/veg_burger.jpg",
  "veg fried rice": "/veg_fried_rice.jpg",
  "vanilla milkshake": "/venila_milkshake.jpg",
  "watermelon juice": "/watermelon_juice.jpg",
};

const NAME_PATTERNS = [
  [/butter\s*chicken/i, "/Butter_Chicken.jpg"],
  [/cheese\s*burst/i, "/Cheese_Burst_Pizza.jpg"],
  [/farmhouse/i, "/Farmhouse_Pizza.jpg"],
  [/pepperoni/i, "/Pepperoni_Pizza.jpg"],
  [/margherita|margarita|pizza/i, "/Pepperoni_Pizza.jpg"],
  [/chicken\s*biry?ani/i, "/Chicken_Biryani.jpg"],
  [/mutton\s*biry?ani/i, "/Mutton_Biryani.jpg"],
  [/biry?ani/i, "/Chicken_Biryani.jpg"],
  [/double\s*patty/i, "/Double_patty_burger.jpg"],
  [/chicken\s*burger/i, "/Chicken_Burger.jpg"],
  [/veg\s*burger/i, "/veg_burger.jpg"],
  [/burger/i, "/veg_burger.jpg"],
  [/chicken\s*fried\s*rice/i, "/chicken_fried_rice.jpg"],
  [/veg\s*fried\s*rice/i, "/veg_fried_rice.jpg"],
  [/fried\s*rice/i, "/veg_fried_rice.jpg"],
  [/noodle/i, "/chicken_noodel.jpg"],
  [/nugget/i, "/Chicken_Nuggets.jpg"],
  [/shawarma/i, "/Chicken_Shawarma.jpg"],
  [/chilli\s*chicken/i, "/chilli_chicken.jpg"],
  [/tandoori/i, "/Tandoori_Chicken.jpg"],
  [/paneer\s*butter|butter\s*paneer/i, "/Paneer_Butter_Masala.jpg"],
  [/paneer\s*tikka/i, "/Paneer_Tikka.jpg"],
  [/paneer|masala|curry/i, "/Paneer_Butter_Masala.jpg"],
  [/pasta|alfredo/i, "/Pasta_Alfredo.jpg"],
  [/brownie/i, "/chocolate_brownie_dessert.jpg"],
  [/tiramisu/i, "/Tiramisu.jpg"],
  [/red\s*velvet/i, "/Red_Velvet_Cake.jpg"],
  [/sundae/i, "/Strawberry_Sundae.jpg"],
  [/vanilla\s*ice/i, "/Vanilla_Ice_Cream.jpg"],
  [/ice\s*cream/i, "/Vanilla_Ice_Cream.jpg"],
  [/cake/i, "/Red_Velvet_Cake.jpg"],
  [/chocolate\s*(milk\s*)?shake/i, "/chocolate_milkshake.jpg"],
  [/vanilla\s*(milk\s*)?shake/i, "/venila_milkshake.jpg"],
  [/shake/i, "/chocolate_milkshake.jpg"],
  [/mango/i, "/mango_smoothie.jpg"],
  [/smoothie/i, "/mango_smoothie.jpg"],
  [/lemon/i, "/lemon_jucie.jpg"],
  [/watermelon/i, "/watermelon_juice.jpg"],
  [/orange|mocktail/i, "/organe_mocktail.jpg"],
  [/cold\s*coffee/i, "/cold_coffee.jpg"],
  [/coffee/i, "/cold_coffee.jpg"],
  [/green\s*tea|tea/i, "/green_tea.jpg"],
  [/coca|coke|cola/i, "/cocacola.jpg"],
  [/pepsi/i, "/pepci.jpg"],
  [/juice/i, "/watermelon_juice.jpg"],
  [/fries/i, "/French_Fries.jpg"],
];

function normalize(name) {
  return (name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function getMenuImage(item) {
  if (item?.image_url?.trim()) return item.image_url.trim();

  const key = normalize(item?.name);
  if (key && NAME_IMAGES[key]) return NAME_IMAGES[key];

  for (const [pattern, url] of NAME_PATTERNS) {
    if (pattern.test(item?.name || "")) return url;
  }

  const cat = item?.category?.toLowerCase().trim();
  if (cat && CATEGORY_IMAGES[cat]) return CATEGORY_IMAGES[cat];

  return DEFAULT_FOOD;
}
