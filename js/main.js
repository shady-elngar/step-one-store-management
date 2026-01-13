let nameInput = document.getElementById("productName");
let priceInput = document.getElementById("productPrice");
let categInput = document.getElementById("productCategory");
let descInput = document.getElementById("productDesc");
let imgInput = document.getElementById("productImage");

let addButton = document.getElementById("addBtn");
let editButton = document.getElementById("editBtn");
let searchBar = document.getElementById("searchBar");
let formWarning = document.getElementById("formWarning");

let productContainer = [];
let updatedIndex = null;
let currentImage = "";

if (localStorage.getItem("productes")) {
  productContainer = JSON.parse(localStorage.getItem("productes"));
  display();
}

imgInput.addEventListener("change", function () {
  const file = imgInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      currentImage = reader.result;
    };
    reader.readAsDataURL(file);
  }
});

addButton.addEventListener("click", function () {
  if (
    nameInput.value &&
    priceInput.value &&
    categInput.value &&
    descInput.value &&
    currentImage
  ) {
    let product = {
      name: nameInput.value,
      price: priceInput.value,
      categ: categInput.value,
      desc: descInput.value,
      img: currentImage
    };

    productContainer.push(product);
    localStorage.setItem("productes", JSON.stringify(productContainer));

    clearForm();
    display();
    formWarning.classList.add("d-none");
  } else {
    formWarning.classList.remove("d-none");
  }
});

function display() {
  drawProducts(productContainer);
}

function drawProducts(list) {
  let proBox = "";

  for (let i = 0; i < list.length; i++) {
    proBox += `
      <div class="col-md-2 mt-2">
        <div class="product p-2">
          <img class="w-100" src="${list[i].img}">
          <div class="py-2">
            <h4>${list[i].name}</h4>
            <h6>Price: ${list[i].price}</h6>
            <h6>Category: ${list[i].categ}</h6>
            <h6>Units: ${list[i].desc}</h6>
            <button onclick="deleteProduct(${i})" class="btn btn-danger w-100 mb-1">Delete</button>
            <button onclick="setForEdit(${i})" class="btn btn-warning w-100">Edit</button>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("rowData").innerHTML = proBox;
}

function clearForm() {
  nameInput.value = "";
  priceInput.value = "";
  categInput.value = "";
  descInput.value = "";
  imgInput.value = "";
  currentImage = "";

  editButton.classList.add("d-none");
  addButton.classList.remove("d-none");
}

function deleteProduct(index) {
  productContainer.splice(index, 1);
  localStorage.setItem("productes", JSON.stringify(productContainer));
  display();
}

function setForEdit(index) {
  updatedIndex = index;

  nameInput.value = productContainer[index].name;
  priceInput.value = productContainer[index].price;
  categInput.value = productContainer[index].categ;
  descInput.value = productContainer[index].desc;
  currentImage = productContainer[index].img;

  addButton.classList.add("d-none");
  editButton.classList.remove("d-none");
}

editButton.addEventListener("click", function () {
  productContainer[updatedIndex].name = nameInput.value;
  productContainer[updatedIndex].price = priceInput.value;
  productContainer[updatedIndex].categ = categInput.value;
  productContainer[updatedIndex].desc = descInput.value;
  productContainer[updatedIndex].img = currentImage;

  localStorage.setItem("productes", JSON.stringify(productContainer));
  clearForm();
  display();
});


searchBar.addEventListener("input", function () {
  let term = searchBar.value.toLowerCase();

  let filteredProducts = productContainer.filter(product =>
    product.name.toLowerCase().includes(term)
  );

  drawProducts(filteredProducts);
});
