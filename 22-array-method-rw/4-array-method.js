let vegetable = ["totato", "potato", "Garlic", "onion", "carrot"];

console.log(vegetable);

// manually
console.log(vegetable[0]);
console.log(vegetable[1]);
console.log(vegetable[2]);
console.log(vegetable[3]);
console.log(vegetable[4]);

console.log(" ");
// using for loop

for (let i = 0; i < vegetable.length; i++) {
  console.log(vegetable[i]);
}

console.log("  ");

// for of loop

for (let element of vegetable) {
  console.log(element);
}

// forEach method never return anything

let number = [1, 2, 3, 4, 5, 6, 7];

number.forEach((num)=>{


    console.log(num*2);
    

})


// concat


const fruits =["apple","banana","Cheery","mango","grapes","strawberry"]

const shopItemm = vegetable.concat(fruits)

console.log(shopItemm);

console.log(shopItemm.toString());
