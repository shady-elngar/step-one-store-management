let nameInput = document.getElementById("productName")
let priceInput = document.getElementById("productPrice")
let categInput = document.getElementById("productCategory")
let descInput = document.getElementById("productDesc")
let imgInput = document.getElementById("productImage")
let addButton = document.getElementById("addBtn")
let editButton = document.getElementById("editBtn")
let deletBtn = document.getElementById("delbt")
let searchBar = document.getElementById("searchBar")
let formWarning = document.getElementById("formWarning")
let productContainer = []
let updatedIndex;
if (localStorage.getItem("productes") !== null) {
    productContainer = JSON.parse(localStorage.getItem("productes"))
    display()
}
addButton.addEventListener("click", addProduct)

function addProduct() {
    let product = {
        name: nameInput.value,
        price: priceInput.value,
        categ: categInput.value,
        desc: descInput.value,
        img: `images/${ imgInput.files[0]?.name}`
    }

    if (nameInput.value && priceInput.value && categInput.value && descInput.value !== null) {
        productContainer.push(product)
        localStorage.setItem("productes", JSON.stringify(productContainer))
        clearProduct()
        display()
        formWarning.classList.add("d-none")
        formWarning.classList.remove("d-block")

    } else {

        formWarning.classList.remove("d-none")
        formWarning.classList.add("d-block")

    }


}

function display() {
    let cartona = ``
    for (let i = 0; i < productContainer.length; i++) {
        cartona += `<div class="col-md-2 mt-2">
                <div class="product p-2">
                    <img class="w-100" src="${productContainer[i].img}" alt="phone">
                  <div class="py-2">
                    <h2 class="h4 mt-2">${productContainer[i].name}</h2>
                    <h5>Price : <span>${productContainer[i].price}</span></h5>
                    <h5>Cate : <span>${productContainer[i].categ}</span></h5>
                    <h5>Units :<span> ${productContainer[i].desc}</span></h5>
                    <button onclick="deletProduct(${i})" id="delbt" class="btn btn-danger w-100 py-0 mb-2">Delete <i class="fa-regular fa-trash-can"></i></button>
                    <button onclick="setForEdit(${i})" id="setEditBtn" class="btn btn-warning w-100 py-0">Edit <i class="fa-solid fa-pen"></i></button>
                  </div>
                </div>
            </div>`
    }

    document.getElementById("rowData").innerHTML = cartona
}

function clearProduct() {
    nameInput.value = null
    priceInput.value = null
    categInput.value = null
    descInput.value = null
    imgInput.value = null
}

function deletProduct(deletedIndex) {
    productContainer.splice(deletedIndex, 1)
    display()
    localStorage.setItem("productes", JSON.stringify(productContainer))
}

function setForEdit(editIndex) {
    updatedIndex = editIndex
    for (let i = 0; i < productContainer.length; i++) {
        nameInput.value = productContainer[editIndex].name
        priceInput.value = productContainer[editIndex].price
        categInput.value = productContainer[editIndex].categ
        descInput.value = productContainer[editIndex].desc
            // imgInput.files[0].name = productContainer[editIndex].img
    }
    editButton.classList.remove("d-none")
    addButton.classList.add("d-none")
}
editButton.addEventListener("click", function() {
    updateProduct(updatedIndex)
})

function updateProduct(updatedIndex) {
    for (let i = 0; i < productContainer.length; i++) {
        productContainer[updatedIndex].name = nameInput.value
        productContainer[updatedIndex].price = priceInput.value
        productContainer[updatedIndex].categ = categInput.value
        productContainer[updatedIndex].desc = descInput.value
            // productContainer[updatedIndex].img = imgInput.files[0].name
    }
    localStorage.setItem("productes", JSON.stringify(productContainer))
    clearProduct()
    display()
    editButton.classList.add("d-none")
    addButton.classList.remove("d-none")

}

function search() {
    let box = ``;
    let term = searchBar.value
    for (let i = 0; i < productContainer.length; i++) {
        if (productContainer[i].name.toLowerCase().includes(term.toLowerCase())) {
            box += `<div class="col-md-2 mt-2">
            <div class="product p-3">
                <img class="w-100" src="${productContainer[i].img}" alt="phone">
              <div class="py-2">
                <h2 class="h4 mt-2">${productContainer[i].name}</h2>
                <h5>Price : <span>${productContainer[i].price}</span></h5>
                <h5>Cate : <span>${productContainer[i].categ}</span></h5>
                <h5>Units :<span> ${productContainer[i].desc}</span></h5>
                <button onclick="deletProduct(${i})" id="delbt" class="btn btn-danger w-100 py-0 mb-2">Delete <i class="fa-regular fa-trash-can"></i></button>
                <button onclick="setForEdit(${i})" id="setEditBtn" class="btn btn-warning w-100 py-0">Edit <i class="fa-solid fa-pen"></i></button>
              </div>
            </div>
        </div>`

        }

    }
    document.getElementById("rowData").innerHTML = box

}
searchBar.addEventListener("input", search)


function cheackInput(element) {
    let regex = {
        productName: /^[A-Z][a-z]{2,9}/,
        productPrice: /[1-9][0-9][0-9]/,
        productCategory: /(elec|mob|watches)/,
        productDesc: /[1-9]|[0-9][0-9]|[0-9][0-9][0-9]|[0-9][0-9][0-9][0-9]/
    }
    if (regex[element.id].test(element.value) && element.value != null) {

        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        element.nextElementSibling.classList.remove("d-block")
        element.nextElementSibling.classList.add("d-none")


    } else {

        element.classList.remove("is-valid")
        element.classList.add("is-invalid")
        element.nextElementSibling.classList.remove("d-none")
        element.nextElementSibling.classList.add("d-block")

    }

}