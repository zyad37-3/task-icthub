const productsGrid = document.getElementById("productsGrid");
const registerForm = document.getElementById("registerForm");
const searchInput = document.querySelector(".search-box input");
const searchForm = document.querySelector(".search-box");

let products = [];


async function getProducts() {

    try {

        productsGrid.innerHTML = `
            <p class="loading-products">
                Loading products...
            </p>
        `;

        const response = await fetch("https://ecommerce.routemisr.com/api/v1/products" );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const result = await response.json();

        products = result.data;

        displayProducts(products);

    } catch (error) {

        console.log(error);

        productsGrid.innerHTML = `
            <div class="api-error">
                <h3>Something went wrong</h3>
                <p>Could not load products.</p>
            </div>
        `;
    }
}


function displayProducts(productsArray) {

    productsGrid.innerHTML = productsArray.map((product) => {

        return `
            <article class="product-card">

                <div class="product-image">

                    <img
                        src="${product.imageCover}"
                        alt="${product.title}"
                    >

                </div>


                <div class="product-content">

                    <div class="product-title-row">

                        <h3>
                            ${product.title}
                        </h3>

                        <span class="price">
                            $${product.price}
                        </span>

                    </div>


                    <p>
                        ${product.description}
                    </p>


                    <a
                        href="product-details.html?id=${product._id}"
                        class="view-btn"
                    >
                        View Product
                    </a>

                </div>

            </article>
        `;

    }).join("");
}







getProducts();

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;


    
    if (password !== confirmPassword) {

        alert("Password and Confirm Password do not match");

        return;
    }


   
    const userData = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password
    };


  
    localStorage.setItem("userData",JSON.stringify(userData));


    alert("Register Successfully");


    
    registerForm.reset();

});


searchForm.addEventListener("input", function (event) {
    event.preventDefault();

    const searchValue = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});
