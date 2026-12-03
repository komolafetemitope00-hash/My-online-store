
let productArray = localStorage['products'] ?
    JSON.parse(localStorage.getItem('products')) :
    [];
let cartArray = JSON.parse(localStorage.getItem("cart")) || [];

// console.log([1, 2, 4, 5].at(0))

function addProduct() {

    let name = document.getElementById("productName").value;
    let description = document.getElementById("productDescription").value;
    let price = document.getElementById("productPrice").value;
    let quantity = document.getElementById("productQuantity").value;
    let pictureLink = document.getElementById("pictureLink").value;

    if (name && description && price && quantity && pictureLink) {
        // console.log(get_id());

        let product = {
            id: get_id(),
            name: name,
            description: description,
            price: price,
            quantity: quantity,
            picture: pictureLink
        };

        // console.log(product);


        productArray.push(product);
        // console.log(productArray);


        localStorage.setItem("products", JSON.stringify(productArray));

        alertScreen.innerHTML = ""

        adminProductList();

    } else {
        alertScreen.innerHTML = "Field required"
        alertScreen.style.color = "red"
    }
}

function get_id() {
    let last_product = productArray.at(-1)
    return last_product ? last_product.id + 1 : 1
}


function deleteProduct(i) {
    productArray.splice(i, 1);

    localStorage.setItem("products", JSON.stringify(productArray));

    adminProductList();
    displayProducts();
}

//Edit Product
const editProduct = (i) => {

    let newProduct = {
        id: productArray[i].id,
        name: document.getElementById(`editName_${i}`).value,
        description: document.getElementById(`editDescription_${i}`).value,
        price: document.getElementById(`editPrice_${i}`).value,
        quantity: document.getElementById(`editQuantity_${i}`).value,
        picture: document.getElementById(`editPicture_${i}`).value
    };

    productArray.splice(i, 1, newProduct);

    localStorage.setItem("products", JSON.stringify(productArray));

    adminProductList();
    displayProducts();
};


function adminProductList() {

    let adminProductList = document.getElementById("adminProductList");

    if (adminProductList) {

        adminProductList.innerHTML = "";

        for (let i = 0; i < productArray.length; i++) {

            adminProductList.innerHTML += `
               <tr>
                    <td>
                        <img src="${productArray[i].picture}"
                        style="width:55px; height:55px; object-fit:cover; border-radius:5px;">
                    </td>
                    <td>${productArray[i].name}</td>
                    <td>$${Number(productArray[i].price).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}</td>
                    <td>${productArray[i].quantity}</td>
                    <td class="text-truncate" style="max-width: 250px;">${productArray[i].description}</td>
                    <td>
                        <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#editProduct_${i}">Edit
                        </button>
                        <button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteProduct_${i}">Delete</button>
                    </td>
                </tr>
                    <div class="modal fade" id="deleteProduct_${i}" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                <div class="modal-header">
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    Are you sure?
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-danger" data-bs-dismiss="modal">No</button>
                                    <button type="button" class="btn btn-primary" data-bs-dismiss="modal" onclick="deleteProduct(${i})" >Yes</button>
                                </div>
                                </div>
                            </div>
                            </div>

                        
                    <div class="modal fade" id="editProduct_${i}" data-bs-backdrop="static"
                    data-bs-keyboard="false" tabindex="-1"
                    aria-hidden="true">

            <div class="modal-dialog">
                <div class="modal-content">

                    <div class="modal-header">
                        <h5 class="modal-title">Edit Product</h5>
                        <button type="button" class="btn-close"
                            data-bs-dismiss="modal"></button>
                    </div>

                    <div class="modal-body">

                        <input type="text" id="editName_${i}"
                            class="form-control mb-2" value="${productArray[i].name}">

                        <input type="text" id="editDescription_${i}"
                            class="form-control mb-2" value="${productArray[i].description}">

                        <div class="input-group mb-2">
                        <span class="input-group-text">$</span>
                        <input type="number" id="editPrice_${i}"
                            class="form-control" value="${productArray[i].price}" step="0.01">
                    </div>

                        <input type="number" id="editQuantity_${i}"
                            class="form-control mb-2" value="${productArray[i].quantity}">

                        <input type="url" id="editPicture_${i}"
                            class="form-control mb-2" value="${productArray[i].picture}">

                    </div>

                    <div class="modal-footer">
                        <button type="button" class="btn btn-danger"
                            data-bs-dismiss="modal">Cancel</button>

                        <button type="button" class="btn btn-primary"
                            data-bs-dismiss="modal" onclick="editProduct(${i})">
                            Save Changes
                        </button>
                    </div>

                    </div>
                </div>
            </div>
            `;
        }
    }
}
// CUSTOMER PAGES
function displayProducts(products = productArray) {

    let productList = document.getElementById("productList");

    if (productList) {

        productList.innerHTML = "";

        for (let i = 0; i < products.length; i++) {

            productList.innerHTML += `
                <div style="width:600px; border-radius:8px; padding:10px; margin-top:20px; display:inline-block; vertical-align:top; text-align:justify;">

                    <img src="${products[i].picture}"
                        style="width:100%; height:600px; object-fit:contain;">

                    <h3>${products[i].name}</h3>

                    <p style="width:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                        ${products[i].description}
                    </p>

                    <div class="d-flex justify-content-between">

                        <h4>$${Number(products[i].price).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        })}</h4>

                        <button class="btn btn-primary w-25 d-flex justify-content-center gap-2 align-middle"
                            onclick="addToCart(${products[i].id})"
                            style="font-size:1rem; background-color:black; border:none;"><i class="fa-solid fa-cart-shopping mt-1"></i>Cart 
                        </button>

                    </div
                </div>
            `;
        }
    }
}

const updateCartCount = () => {
    let cartCount = document.getElementById("cartArray");
    let totalItems = 0;

    for (let i = 0; i < cartArray.length; i++) {
        totalItems += Number(cartArray[i].cartQuantity);
    }

    if (cartCount) {
        cartCount.innerHTML = totalItems;
    }
};

const addToCart = (id) => {

    let product = productArray.find((value) => value.id == id);

    if (product) {

        let existingProduct = cartArray.find((value) => value.id == id);

        if (existingProduct) {
            existingProduct.cartQuantity++;
        } else {
            cartArray.push({
                ...product,
                cartQuantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cartArray));

        updateCartCount();
        displayCart();
    }
};

function searchProduct() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let res = productArray.filter((value) => {
        return value.name.toLowerCase().includes(searchValue);
    });

    displayProducts(res);
}


const displayCart = () => {
    let cartList = document.getElementById("cartList");
    let cartTotal = 0;

    if (cartList) {
        cartList.innerHTML = "";

        for (let i = 0; i < cartArray.length; i++) {

            let subtotal = Number(cartArray[i].price) * cartArray[i].cartQuantity;
            cartTotal += subtotal;

            cartList.innerHTML += `
                <div class="d-flex justify-content-between align-items-center border-bottom py-3">

                    <div>
                        <img src="${cartArray[i].picture}"
                            style="width:60px; height:60px; object-fit:contain;">
                        <strong>${cartArray[i].name}</strong>
                    </div>

                    <div>
                        $${Number(cartArray[i].price).toFixed(2)}
                    </div>

                    <div>
                        <button class="btn btn-secondary btn-sm"
                            onclick="changeCartQuantity(${i}, -1)">-</button>

                        ${cartArray[i].cartQuantity}

                        <button class="btn btn-secondary btn-sm"
                            onclick="changeCartQuantity(${i}, 1)">+</button>
                    </div>

                    <button class="btn btn-danger btn-sm"
                        onclick="removeFromCart(${i})">
                        Remove
                    </button>

                </div>
            `;
        }

        if (cartArray.length === 0) {
            cartList.innerHTML = "Your cart is empty.";
        }

        document.getElementById("cartTotal").innerHTML = cartTotal.toFixed(2);
    }
};


// REMOVE PRODUCT FROM CART

const removeFromCart = (i) => {
    cartArray.splice(i, 1);

    localStorage.setItem("cart", JSON.stringify(cartArray));

    updateCartCount();
    displayCart();
};

const changeCartQuantity = (i, amount) => {
    let newQuantity = cartArray[i].cartQuantity + amount;

    let product = productArray.find(
        (value) => value.id == cartArray[i].id
    );

    if (product && newQuantity > 0 && newQuantity <= Number(product.quantity)) {

        cartArray[i].cartQuantity = newQuantity;

        localStorage.setItem("cart", JSON.stringify(cartArray));

        displayCart();
        updateCartCount();

    } else if (product && newQuantity > Number(product.quantity)) {

        alert("Available stock limit reached!");
    }
};


//Timers
let time = 600;
        let timer;

        const startTimer = () => {

            timer = setInterval(() => {

                time--;

                let minutes = Math.floor(time / 60);
                let seconds = time % 60;

                document.getElementById("count").innerHTML =
                    minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

                if (time == 0) {
                    clearInterval(timer);
                    document.getElementById("count").innerHTML = "Offer Expired!";
                }

            }, 1000);
};

startTimer();
adminProductList();
displayProducts();
displayCart();
updateCartCount();



