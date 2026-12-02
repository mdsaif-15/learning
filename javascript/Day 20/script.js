// // Q1
// const nums = [1, 2, 3, 4, 5]
// Array.prototype.myForEach = function (callback) {
//     for (let i = 0; i <= this.length - 1; i++) {
//         callback(this[i], i, this)
//     }
// }
// // console.log(myForEach(arr * 2));

// // nums.myForEach(n => console.log(n))

// Array.prototype.myMap = function (callback) {
//     result = []
//     for (let i = 0; i <= this.length - 1; i++) {
//         result.push(callback(this[i], i, this));
//     }
//     return result;
// }
// // nums.myMap(n => console.log(n * 2))

// Array.prototype.myfilter = function (callback) {
//     result = []
//     for (let i = 1; i <= this.length; i++) {
//         if (callback(this[i], i, this)) {
//             result.push(this[i]);
//         }
//     }
//     return result;
// }

// // console.log(nums.myFilter(n => n % 2 === 0));

// const products = [
//     { name: "iPhone", category: "Mobile", price: 70000 },
//     { name: "Samsung", category: "Mobile", price: 55000 },
//     { name: "MacBook", category: "Laptop", price: 120000 },
//     { name: "Dell", category: "Laptop", price: 80000 },
//     { name: "AirPods", category: "Audio", price: 15000 },
// ];

// const keys = Object.keys(products)
// // console.log(keys)

// function groupBy(array, key) {
//     result = {}
//     const objects = array.myMap((n) => {
//         if (key === n[key]) {
//             result.push(n)
//         }

//     })
//     return result
// }


// // console.log(groupBy(products, "Audio"))
// // console.log(groupBy(products, "category"));

// const arr = [1, [2, [3, [4, [5]]]], [6, 7]];

// const deepFlatten = (arr) => {
//     // acc = []
//     return arr.reduce(
//         (acc, val) => acc.concat(Array.isArray(val) ? deepFlatten(val) : val),
//         []
//     );
// };
// // console.log(deepFlatten(arr)); // [1, 2, 3, 4, 5, 6, 7]
// let count = 0;
// const flattenByDepth = (arr, depth) => {
//     return arr.reduce(
//         (acc, val) => acc.concat(Array.isArray(val) && count < depth ?
//             deepFlatten(val, depth, count + 1)
//             : val
//         ), []
//     )
// }

// // console.log(flattenByDepth(arr, 1))

// // Q4

// // function add(a, b, c) {
// //   return a + b + c;
// // }



// function carry(add) {
//     const sum = 0;
//     add = (...args) => {
//         for (const arg of args) {
//             sum += arg;
//             return sum;
//         }
//     }
//     return add;
// }

// // const curriedAdd = curry(add);

// // console.log(curriedAdd(1)(2)(3));   // 6
// // console.log(curriedAdd(1, 2)(3));   // 6
// // console.log(curriedAdd(1)(2, 3));   // 6
// // console.log(curriedAdd(1, 2, 3));   // 6

// // Q5...

// const deepSearch = (data, target) => {
//     const deStructure = (data) => {
//         for (let i = 0; i < data.length; i++) {
//             return i;
//         }
//     }
//     if (Array.isArray(data)) {
//         deStructure(data) === target;
//         return true;
//     } else if (typeof (data) === "object") {
//         deStructure(data) === target;
//         return true;
//     } else if (!Array.isArray(data) && !typeof (data) === "object" && data !== null) {
//         deStructure(data) === target;
//     } else {
//         return false;
//     }
// }
// // const data = {
// //     user: {
// //         profile: {
// //             name: "Dibyo",
// //             skills: ["JavaScript", "React", "Node.js"]
// //         }
// //     },
// //     projects: [
// //         { name: "Clicksy", tech: ["React", "MongoDB"] },
// //         { name: "NexGear", tech: ["Node.js", "Redis"] }
// //     ]
// // };

// // console.log(deepSearch(data, "Redis"));   // true
// // console.log(deepSearch(data, "Python"));  // false


// // Q6...

// const multiplier = (n) => {
//     return (m) => m * n;
// }

// const twoX = multiplier(2);
// const hundredX = multiplier(100);

// // console.log(twoX(12));
// // console.log(hundredX(2))

// const adder = (n) => {
//     return (m) => m + n
// }

// const plustwo = adder(5);
// // console.log(plustwo(1));





// // Q7...
// function compose(...fns) {
//     for (let opration = length.fns; opration == 0; opration--) {
//         return fns[opration]
//     }
// }
// function pipe(...fns) {
//     for (let fn in fns) {
//         let result = fn
//         // console.log(result);

//         // return fns[opration]
//     }
// }   //* executes left-to-right  */ 

// const addertwo = x => x + 2;
// const tenX = x => x * 10;
// const sub5 = x => x - 5;

// const transform1 = pipe(addertwo)
// const transform2 = compose(addertwo)

// // console.log(transform1(10))
// // console.log(transform2(20))


const template = "Hello {{user.name}}, your order #{{order.id}} worth ₹{{order.total}} is confirmed.";

const data = {
    user: { name: "Dibyo" },
    order: { id: 1025, total: 4999 }
};

// renderTemplate(template, data);
// "Hello Dibyo, your order #1025 worth ₹4999 is confirmed."

const renderTemplate = (template, data) => {
    let template1 = template.replaceAll("{{", "")
    let template2 = template1.replaceAll("}}", "")

    let template3 = template2.replace("user.name", data.user.name)
    let template4 = template3.replace("order.id", data.order.id)
    let template5 = template4.replace("order.total", data.order.total)
    // console.log(template5)
}
renderTemplate(template, data);



// Q11.


const chunk = (arr, size) => {
    finalResult = [];
    for (let i = 0; i <= arr.length; i++) {
        let result = arr.splice(i, size);
        finalResult.push(result);
        // i += size - 1;
    }
    return finalResult;
}
console.log(chunk([1, 2, 3, 4, 5, 6], 2))

