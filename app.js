const arr = [0, 0, 0, 0, 7, 0, 1];

let aefs = 0;

for (let i = 0; i < arr.length; i++) {
  aefs += (arr[i] === 0) ? 1 : 0;
}

console.log(aefs);
