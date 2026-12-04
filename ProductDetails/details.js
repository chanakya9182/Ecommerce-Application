document.addEventListener("DOMContentLoaded",()=>{
    let productDetails = document.getElementById("productDetails");
    let allproducts = JSON.parse(localStorage.getItem("allproducts"))
    let productid = localStorage.getItem("productid");
    //console.log(productDetails,allproducts,productid );

    if(allproducts && productid){
    let selectedProduct = allproducts.find((v)=>{
        return v.id==productid;
    });
    console.log(selectedProduct)
     
    if(selectedProduct){
        
         let reviews = selectedProduct.reviews;
        productDetails.innerHTML = `<div class="product-card">

    <img src="${selectedProduct.thumbnail}" alt="${selectedProduct.title}">

    

    <div class="product-info">
    <h1>${selectedProduct.title}</h1>
        <span class="rating">
            <span class="stars">
                ${"★".repeat(Math.round(selectedProduct.rating))}
                ${"☆".repeat(5 - Math.round(selectedProduct.rating))}
            </span>
            ${selectedProduct.rating}
        </span>
        <p>${selectedProduct.description}</p>

        <h3 class="price">
           Price: ₹${(selectedProduct.price * 94.05).toFixed(0)}
        </h3>
        <button id="addToCart">Add to Cart</button>
        <button id="backToHome">Back To Home</button>
        

    </div>

    <div class="product-bottom">


    <h2>Customer Reviews</h2>
    ${reviews.map((review) => `
        <div class="review">
            <h4>${review.reviewerName}</h4>
            <p>⭐ ${review.rating}/5</p>
            <p>${review.comment}</p>
        </div>
    `).join("")}


        </div>

    </div>

</div>`;
     
     document.getElementById("backToHome").addEventListener("click",()=>{
        window.location.href = "../Home/home.html";
     })

     document.getElementById("addToCart").addEventListener("click",()=>{
        addingToCart(selectedProduct);
     });


    }

    else{
        productDetails.innerHTML = `<p>Product Not Awailable</p>`
    }
}
else{
    productDetails.innerHTML = `<p>Product Not Found...</p>`
}
    
})

function addingToCart(product){
    console.log(product);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product Added Successfully");

}

