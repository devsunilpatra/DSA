// 1. Flatten an array:-

// const arr = [1, [2, 3], [4, 5, [6, [19, [31, 32], 20], 6]], [10, 11]];

// function flattenArray(arr){

// const result = [];

// for(const item of arr){

//     if(Array.isArray(item)){

//         result.push(...flattenArray(item))
//     }else{

//         result.push(item)
//     }
// }

// return result;

// }

// console.log(flattenArray(arr));

// 2. Move all 0's to right:-

const arr = [0, 1, 0, 3, 0, 5];

const result = [];

let zeros = 0;

for (const item of arr) {
  item === 0 ? zeros++ : result.push(item);
}

while (zeros--) result.push(0);

console.log(result)