
// Shopping List Manager
// Create an array with at least 5 items

let shoppingList = ["Milk", "Bread", "Eggs", "Sugar", "Rice"];

// Task 1: Display Items
function displayItems() {
    console.log("Shopping List:");
    shoppingList.forEach((item, index) => {
        console.log(index + 1 + ". " + item);
    });
}

// Task 2: Add Item
function addItem(item) {
    shoppingList.push(item); // add to array
    console.log(item + " added.");
    displayItems(); // show updated list
}

// Task 3: Remove Item
function removeItem(item) {
    let index = shoppingList.indexOf(item);

    if (index !== -1) {
        shoppingList.splice(index, 1); // remove item
        console.log(item + " removed.");
    } else {
        console.log("item not found.");
    }
    displayItems();
}

// Task 4:Search Item
// Task 4: Search Item
// ================================
function searchItem(item) {
if (shoppingList.includes(item)) {
console.log(item + " exists in the list.");
} else {
console.log(item + " not found.");
}
}

// Task 5: Count Items
function countItems() {
console.log("Total items: " + shoppingList.length);
}

// Task 6: Priority List (First 3 items)
function getPriorityList() {
let priority = shoppingList.slice(0, 3);
console.log("Priority List:", priority);
return priority;
}

// Task 7: Demonstration
// Call all functions at least once

displayItems();

addItem("Soap");

removeItem("Bread");

searchItem("Eggs");

searchItem("Meat");

countItems();

getPriorityList();