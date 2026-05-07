

function updateProductCount(count) {
    document.getElementById("productCount").innerHTML = count;
}
// Selectors
var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDisc = document.getElementById("productDisc");
var productImage = document.getElementById("productImage");
var row = document.getElementById("row");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var searchInput = document.getElementById("searchProduct");

var globalIndex;
var productList = localStorage.getItem("productList") ? JSON.parse(localStorage.getItem("productList")) : [];

// Initial Display
displayProduct(productList, false);

// ================= Validation =================

function toggleUI(element, isValid) {
    if (isValid) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
    }
}

function validateName() {
    var val = productName.value;
    var err = document.getElementById("nameError");
    if (val === "") {
        err.innerHTML = "Name is required!";
        err.classList.remove("d-none");
        toggleUI(productName, false);
        return false;
    } else if (!/^[A-Z]/.test(val)) {
        err.innerHTML = "First letter must be Capital!";
        err.classList.remove("d-none");
        toggleUI(productName, false);
        return false;
    } else if (val.length < 4) {
        err.innerHTML = "Min 4 characters required";
        err.classList.remove("d-none");
        toggleUI(productName, false);
        return false;
    } else {
        err.classList.add("d-none");
        toggleUI(productName, true);
        return true;
    }
}

function validatePrice() {
    var val = productPrice.value;
    var err = document.getElementById("priceError");
    if (val === "") {
        err.innerHTML = "Price required!";
        err.classList.remove("d-none");
        toggleUI(productPrice, false);
        return false;
    } else if (val < 2000 || val > 80000) {
        err.innerHTML = "Must be between 2000 - 80000";
        err.classList.remove("d-none");
        toggleUI(productPrice, false);
        return false;
    } else {
        err.classList.add("d-none");
        toggleUI(productPrice, true);
        return true;
    }
}

function validateDesc() {
    var val = productDisc.value;
    var err = document.getElementById("descError");
    if (val.length < 12) {
        err.innerHTML = "Description is too short (min 12)";
        err.classList.remove("d-none");
        toggleUI(productDisc, false);
        return false;
    } else {
        err.classList.add("d-none");
        toggleUI(productDisc, true);
        return true;
    }
}

function validateImage() {
    var err = document.getElementById("imageError");
    if (productImage.files.length === 0) {
        err.innerHTML = "Please upload an image";
        err.classList.remove("d-none");
        toggleUI(productImage, false);
        return false;
    } else {
        err.classList.add("d-none");
        toggleUI(productImage, true);
        return true;
    }
}

// ================= CRUD Operations =================

function addProduct() {
    if (validateName() && validatePrice() && validateDesc() && validateImage()) {
        var reader = new FileReader();
        reader.readAsDataURL(productImage.files[0]);
        reader.onload = function () {
            var product = {
                nam: productName.value,
                price: productPrice.value,
                cat: productCategory.value,
                Dis: productDisc.value,
                Imag: reader.result,
            };
            productList.push(product);
            saveData();
            clearForm();
            // تنبيه النجاح
            Swal.fire({
                icon: 'success',
                title: 'Added!',
                text: 'Product added successfully',
                timer: 1500,
                showConfirmButton: false
            });
        };
    }
}

function displayProduct(list, isSearching) {
    var cartona = "";
    if (list.length > 0) {
        for (var i = 0; i < list.length; i++) {
            cartona += `
            <div class="col-lg-4 col-md-6">
                <div class="product-card shadow-sm">
                    <div class="img-container">
                        <span class="badge-cat shadow-sm">${list[i].cat}</span>
                        <img src="${list[i].Imag}" style="width:100%">
                    </div>
                    <div class="p-4">
                        <h5 class="fw-bold text-withe text-center mb-1">${list[i].nam}</h5>
                        <p class=" small  text-red text-center" style="height: 40px; overflow: hidden;">${list[i].Dis}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <span class="price-tag">${list[i].price} <small style="font-size: 0.7rem;">EGP</small></span>
                            <div class="d-flex gap-2">
                                <button onclick="setFormToUpdate(${list[i].originalIndex ?? i})" class="btn btn-sm btn-outline-success border-0 bg-light ">✏️</button>
                                <button onclick="deleteProduct(${list[i].originalIndex ?? i})" class="btn btn-sm btn-outline-danger border-0 bg-light">🗑️</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
        }
        row.innerHTML = cartona; updateProductCount(list.length);
    } else {
        row.innerHTML = `<div class="col-12 text-center py-5"><h3 class="text-white">No Products Found</h3></div>`; updateProductCount(0);
    }
}

function saveData() {
    localStorage.setItem("productList", JSON.stringify(productList));
    displayProduct(productList, false);
}

function clearForm() {
    productName.value = ""; productPrice.value = ""; productCategory.value = ""; productDisc.value = ""; productImage.value = "";
    [productName, productPrice, productDisc, productImage].forEach(el => el.classList.remove('is-valid', 'is-invalid'));
}

function deleteProduct(index) {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#6366f1',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            productList.splice(index, 1);
            saveData();
            Swal.fire('Deleted!', 'Product has been removed.', 'success');
        }
    });
}

function setFormToUpdate(index) {
    globalIndex = index;
    productName.value = productList[index].nam;
    productPrice.value = productList[index].price;
    productCategory.value = productList[index].cat;
    productDisc.value = productList[index].Dis;

    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProduct() {
    if (validateName() && validatePrice() && validateDesc()) {
        productList[globalIndex].nam = productName.value;
        productList[globalIndex].price = productPrice.value;
        productList[globalIndex].cat = productCategory.value;
        productList[globalIndex].Dis = productDisc.value;

        if (productImage.files.length > 0) {
            var reader = new FileReader();
            reader.readAsDataURL(productImage.files[0]);
            reader.onload = function () {
                productList[globalIndex].Imag = reader.result;
                finishUpdate();
            };
        } else {
            finishUpdate();
        }
    }
}


function filterByCategory() {
    var selectedCat = document.getElementById("filterCategory").value;
    
    if (selectedCat === "all") {
        displayProduct(productList, false);
    } else {
        var filtered = productList
            .map((p, index) => ({ ...p, originalIndex: index }))
            .filter(p => p.cat === selectedCat);
            
        displayProduct(filtered, true);
    }
}

function finishUpdate() {
    saveData();
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    clearForm();
    Swal.fire('Updated!', 'Product info has been updated.', 'success');
}

function searchProduct() {
    var term = searchInput.value.toLowerCase();
    if (term === "") {
        displayProduct(productList, false);
        return;
    }
    var filtered = productList
        .map((p, index) => ({ ...p, originalIndex: index }))
        .filter(p => p.nam.toLowerCase().includes(term));
    displayProduct(filtered, true);
}