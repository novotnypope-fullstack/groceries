const inventory = [
  { name: "apple", category: "fruit", price: 0.5, quantity: 120 },
  { name: "banana", category: "fruit", price: 0.3, quantity: 80 },
  { name: "milk", category: "dairy", price: 3.2, quantity: 45 },
  { name: "bread", category: "bakery", price: 2.1, quantity: 30 },
  { name: "chicken", category: "meat", price: 8.99, quantity: 15 },
  { name: "yogurt", category: "dairy", price: 4.5, quantity: 5 },
  { name: "orange", category: "fruit", price: 0.6, quantity: 95 }
];

/**
 * Finds an item in the inventory by name (case-insensitive)
 * @param {string} name - The name of the item to find
 * @returns {Object|null} The item object or null if not found
 */
function findItemByName(name) {
  const lowerName = name.toLowerCase();
  return inventory.find(item => item.name.toLowerCase() === lowerName) || null;
}

/**
 * Returns all items in a given category
 * @param {string} category - The category to filter by
 * @returns {Array} Array of matching items
 */
function getItemsByCategory(category) {
  const lowerCat = category.toLowerCase();
  return inventory.filter(item => item.category.toLowerCase() === lowerCat);
}

/**
 * Calculates the total value of all inventory
 * @returns {number} Total value in dollars
 */
function calculateTotalInventoryValue() {
  return inventory.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Returns items that have low stock (quantity < 20)
 * @returns {Array} Low stock items
 */
function getLowStockItems() {
  return inventory.filter(item => item.quantity < 20);
}

/**
 * Adds a new item to the inventory
 * @param {string} name 
 * @param {string} category 
 * @param {number} price 
 * @param {number} quantity 
 */
function addItem(name, category, price, quantity) {
  const newItem = { name: name.toLowerCase(), category: category.toLowerCase(), price, quantity };
  inventory.push(newItem);
}

/**
 * Updates the quantity of an existing item by name (case-insensitive)
 * @param {string} name
 * @param {number} newQuantity
 * @returns {boolean} true if updated, false if not found
 */
function updateQuantity(name, newQuantity) {
  const item = findItemByName(name);
  if (item) {
    item.quantity = newQuantity;
    return true;
  }
  return false;
}

/**
 * Removes an item from inventory by name (case-insensitive)
 * @param {string} name
 * @returns {boolean} true if removed, false if not found
 */
function removeItem(name) {
  const lowerName = name.toLowerCase();
  const index = inventory.findIndex(item => item.name.toLowerCase() === lowerName);
  if (index !== -1) {
    inventory.splice(index, 1);
    return true;
  }
  return false;
}

/**
 * Returns a new array of items sorted by price (ascending)
 * @returns {Array} Sorted items
 */
function getItemsSortedByPrice() {
  return [...inventory].sort((a, b) => a.price - b.price);
}
