document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})



function displayCart(){
let cartContent = document.getElementById("cartContent");
let totalPrice = document.getElementById("totalPrice");
let cart = JSON.parse(localStorage.getItem("cart"))||[];
console.log(cartContent,totalPrice,cart);

let totalBill = 0;
if(cart.length==0){
    cartContent.innerHTML = `Your cart is Empty...start Shopping`;
    totalPrice.innerHTML="";
}else{
    cart.map((v,i)=>{
        totalBill+=v.price *90;
        console.log(v);

        let newElement = document.createElement("div");
        newElement.innerHTML = 
             
             `
             <div class="cart-box">

             <div id="image">
             <img src="${v.thumbnail}" alt="${v.title}">
             </div>
             <div id="cart-info">
             <h1>${v.title}</h1>
             <h3>Category:${v.category}</h3>
             <h3>Awailability:${v.availabilityStatus}</h3>
             <h3>Return Policy:${v.returnPolicy}</h3>
             <h3>Shipping Information:${v.shippingInformation}</h3>
             <h3>Stock:${v.stock}</h3>
             <h3>Warranty Information:${v.warrantyInformation}</h3>
             <h3>Price:${v.price}</h3>
             </div>
             <div>
                 <button onclick="removeFromCart(${i})">Remove</button>
             </div>

             </div>`
              
             cartContent.append(newElement);
             totalPrice.innerHTML = `<h3><h1>Total Price :</h1> ${totalBill}</h3>`;

    });
}

}

function removeFromCart(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    window.location.reload();

}