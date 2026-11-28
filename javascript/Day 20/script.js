// Q1
const nums = [1, 2, 3, 4, 5]
Array.prototype.myForEach = function (callback) {
    for (let i = 0; i <= this.length - 1; i++) {
        callback(this[i], i, this)
    }
}
// console.log(myForEach(arr * 2));

// nums.myForEach(n => console.log(n))

Array.prototype.myMap = function (callback) {
    result = []
    for (let i = 0; i <= this.length - 1; i++) {
        result.push(callback(this[i], i, this));
    }
    return result;
}
// nums.myMap(n => console.log(n * 2))

Array.prototype.myfilter = function (callback) {
    result = []
    for (let i = 1; i <= this.length; i++) {
        if (callback(this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
}

// console.log(nums.myFilter(n => n % 2 === 0));

const products = [
    { name: "iPhone", category: "Mobile", price: 70000 },
    { name: "Samsung", category: "Mobile", price: 55000 },
    { name: "MacBook", category: "Laptop", price: 120000 },
    { name: "Dell", category: "Laptop", price: 80000 },
    { name: "AirPods", category: "Audio", price: 15000 },
];

const keys = Object.keys(products)
// console.log(keys)

function groupBy(array, key) {
    result = {}
    const objects = array.myMap((n) => {
        if (key === n[key]) {
            result.push(n)
        }

    })
    return result
}


// console.log(groupBy(products, "Audio"))
// console.log(groupBy(products, "category"));

const arr = [1, [2, [3, [4, [5]]]], [6, 7]];

const deepFlatten = (arr) => {
    // acc = []
    return arr.reduce(
        (acc, val) => acc.concat(Array.isArray(val) ? deepFlatten(val) : val),
        []
    );
};
// console.log(deepFlatten(arr)); // [1, 2, 3, 4, 5, 6, 7]
let count = 0;
const flattenByDepth = (arr, depth) => {
    return arr.reduce(
        (acc, val) => acc.concat(Array.isArray(val) && count < depth ?
            deepFlatten(val, depth, count + 1)
            : val
        ), []
    )
}

// console.log(flattenByDepth(arr, 1))

// Q4

// function add(a, b, c) {
//   return a + b + c;
// }



function carry(add) {
    const sum = 0;
    add = (...args) => {
        for (const arg of args) {
            sum += arg;
            return sum;
        }
    }
    return add;
}

const curriedAdd = curry(add);

// console.log(curriedAdd(1)(2)(3));   // 6
// console.log(curriedAdd(1, 2)(3));   // 6
// console.log(curriedAdd(1)(2, 3));   // 6
// console.log(curriedAdd(1, 2, 3));   // 6

// Q5...

const deepSearch = (data, target) => {
    function deStructure
    for (let i = 0; i < data.length; i++) {
        if()
    }
}