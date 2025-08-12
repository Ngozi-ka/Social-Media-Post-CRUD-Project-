//GETTING THE ELEMENTS FROM HTML
let form = document.getElementById("form");
let input = document.getElementById("input");
let errorMsg = document.getElementById("errorMsg");
let posts = document.getElementById("posts");

// SUBMITTING THE FORM
form.addEventListener("submit", function (e) {
  e.preventDefault();
  formValdation();
});

//VALIDATING THE FORM (SUCCESS OR FAILURE)
let formValdation = function () {
  if (input.value === "") {
    errorMsg.innerHTML = "This space most not be empty";
  } else {
    errorMsg.innerHTML = "";
    storeData();
  }
};

//ACCEPTING AND STORING FORM INPUT TO THIS DATA OBJECT
let data = {};

let storeData = function () {
  data["post"] = input.value;
  console.log(data);
  createPost();
};

//CREATING POST USING THE HTML TEMPLATE
let createPost = function () {
  posts.innerHTML += `<div>
                    <p>${data.post}</p>
                    <span class="options">
                        <button onClick ="editPost(this)" id="edit">Edit</button>
                        <button onClick ="deletePost(this)" id="del">Delete</button>
                    </span>
                </div>`;
  input.value = "";
};

//GIVING FUNCTIONALITY TO THE DELETE BUTTON
let deletePost = function (e) {
  e.parentElement.parentElement.remove();
};

//GIVING FUNCTIONALITY TO THE EDIT BUTTON
let editPost = function (e) {
  input.value = e.parentElement.previousElementSibling.innerHTML;
  e.parentElement.parentElement.remove();
};
