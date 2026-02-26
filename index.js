const counter= document.querySelectorAll(".quantity");

console.log(counter);


const increment= document.querySelectorAll(".incr");
console.log(increment);

const decrement= document.querySelectorAll(".decr");
console.log(decrement);
const totalDisplay = document.querySelector(".total");

increment.forEach(function(button){

    button.addEventListener("click", function(){

        
        let quantity = button.nextElementSibling;
        quantity.innerHTML++;

        ComputeTotal();
        

    });

});

decrement.forEach(function(button){

    button.addEventListener("click", function(){

        let quantity = button.previousElementSibling;

        if(quantity.innerHTML > 0){
            quantity.innerHTML--;
            ComputeTotal();
        }

    });

});

// deleting items for the card
const itemsDelete= document.querySelectorAll(".remove");
console.log(itemsDelete)


itemsDelete.forEach(function (button){
    button.addEventListener('click', function(){
        let card = button.closest(".card-body");
        card.remove();

    })
});

//  liking the item
const hearts= document.querySelectorAll(".heart");
console.log(hearts)

hearts.forEach(function(button) {
    button.addEventListener('click', function(){
        button.setAttribute('style', " color: red")
    })
    
});
function ComputeTotal(){
    let totals = 0;

        const prices = document.querySelectorAll(".unit-price");
        const quantities = document.querySelectorAll(".quantity");

        for(let i = 0; i < prices.length; i++){

            const price = parseInt(prices[i].textContent.replace("$", ""));
            const qty = parseInt(quantities[i].textContent);

            totals += price * qty;

        }

        totalDisplay.innerHTML = `${totals} $`;
}












