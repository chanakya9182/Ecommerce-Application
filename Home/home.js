let product = [];

 function fetchingData() {
    fetch("https://dummyjson.com/products")
    .then((res)=>{
        return res.json();
    })
    .then((val)=>{
        console.log(val.products);
        product = val.products;
        localStorage.setItem("allproducts",JSON.stringify(product));
        displayProducts(product);
        
    });
}
fetchingData();

function displayProducts(prod){
    console.log(prod);

    let output = "";
    prod.map((val)=>{
        output +=`
        <div class="product-card">

    <img src="${val.thumbnail}" alt="${val.title}">

    <h1>${val.title}</h1>

    <div class="product-info">
        <span class="rating">
            <span class="stars">
                ${"★".repeat(Math.round(val.rating))}
                ${"☆".repeat(5 - Math.round(val.rating))}
            </span>
            ${val.rating}
        </span>

        <h3 class="price">
            ₹${(val.price * 94.05).toFixed(0)}
        </h3>
    </div>

    <div class="product-bottom">

        <span class="${val.stock > 0 ? 'available' : 'out-stock'}">
            ${val.stock > 0 ? '✔ In Stock' : '✖ Out of Stock'}
        </span>

        <button " onclick="viewDetails(${val.id})">
            Details
        </button>

    </div>

    <p class="product-description" id="desc-${val.id}" hidden>
        ${val.description}
    </p>

</div>
        `;
    });
    document.getElementById("productContainer").innerHTML=output;
}

document.getElementById("searchProduct")
        .addEventListener("input",(e)=>{
            let searchTerm = e.target.value.toLowerCase();
            let filteredProduct = product.filter((val)=>{
                return val.title.toLowerCase().includes(searchTerm) ||
                       val.category.toLowerCase().includes(searchTerm) 
            })

            displayProducts(filteredProduct)
        })

        function viewDetails(id){
            localStorage.setItem("productid",id);
            window.location.href = "../ProductDetails/details.html";
        }