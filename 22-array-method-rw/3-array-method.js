let vegetables = ["potato", "tomato", "carrot", "Beet", "onion", "okra", "pea"];

console.log("vegetables", vegetables);
console.log(" ");

// adding element to an array in last

vegetables.push("Corn");

console.log(vegetables);

console.log(" ");

// adding element to an array from the starting

vegetables.unshift("Capsicum");

console.log(vegetables);
console.log(" ");

// removing the last element of an array

vegetables.pop();
console.log(vegetables);

// removing the first element of an array

vegetables.shift();

console.log(vegetables);

// The splice() method adds and/or removes and replace array elements.

// The splice() method
// overwrites the original array.

// splice("starting index", "delete count", "item", "item");

const vegetable = ["potato", "onion", "garlic", "tomato", "ladiesFinger"];

console.log(vegetable);

// remove
vegetable.splice(1, 2);

console.log(vegetable);

console.log(" ");

// replace

console.log(vegetable);


vegetable.splice(1,1,"ginger")

console.log(vegetable);


// adding element

vegetable.splice(1,0,"cabbage","carrot"   );

console.log(vegetable);

