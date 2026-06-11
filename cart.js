
function addItem(cart, item, quantity){
    cart.push({Item: item, Quantity: quantity})
    return cart
};

function removeItem(cart, item){
    for (let i =0; i < cart.length; i++){
        if (cart[i].Item === item){
            cart.splice(i,1)
        }
    }
    if(cart.length === 0){
        return []
    }
    return cart
};

function getTotalItems(cart){
    let total = 0;
    for (let i =0; i < cart.length; i++){
            total += cart[i].Quantity
    }
    return total
};

module.exports = {addItem, removeItem, getTotalItems};

// let cart1 = [{Item: "carrot", Quantity: 5}];
// console.log(addItem(cart1, "banana", 3))
// console.log(removeItem(cart1, "carrot"))
// console.log(getTotalItems(cart1));