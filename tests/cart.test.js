//I had to look up what was causing some issues, and I learned about toEqual in the process
const cart = require('../cart.js')

let cart1 = [{Item: "carrot", Quantity: 5}];
let cart2 = [{Item: "carrot", Quantity: 5}];
let cart3 = [{Item: "carrot", Quantity: 5}];

describe("cart", () => {
    test("Should add an item to original array", () => {
        expect(cart.addItem(cart1, "banana", 3)).toEqual([{Item: "carrot", Quantity: 5}, {Item: "banana", Quantity: 3}]);
    });
});
describe("cart", () => {
    test("Should remove specified item from cart", () => {
        expect(cart.removeItem(cart2, "carrot")).toEqual([]);
    });
});
describe("cart", () => {
    test("Should return cart item total", () => {
        expect(cart.getTotalItems(cart3)).toBe(5);
    })
});

