const cl = console.log;

const commentForm = document.getElementById("commentForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const postId = document.getElementById("postId");
const body = document.getElementById("body");

const editBtn = document.getElementById("editBtn");
const updateBtn = document.getElementById("updateBtn");

const commentContainer = document.getElementById("commentContainer");

let postArr = [];

let baseURl = "https://jsonplaceholder.typicode.com";

function snackbar(msg, icon) {
  swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

let postUrl = `${baseURl}/comments`;

function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

const spinner = document.getElementById("spinner");

function fetchComment() {
  spinner.classList.remove("d-none");

  fetch(postUrl, {
    method: "GET",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new error("something went wrong", "error");
      }
    })
    .then((res) => {
      creatCard(res);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

fetchComment();

function creatCard(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += `
  
            <div class= "col-md-3 mt-3" id="${ele.id}">
            <div class="card shadow h-100 d-flex flex-column">
                <div class="card-header">
                <div data-toggle="tooltip" data-placement="top" title="${ele.name}"><strong>${ele.name}</strong></div>
                </div>
                <div class="card-body">
                  <div><strong>Email : ${ele.email}</strong></div>
                  
                  <div class="mt-4">${ele.body}</div>

                  <div><strong>${ele.postId}</strong></div>
                </div>
                <div class="card-footer d-flex justify-content-between border-primary">
                  <button class="btn btn-light  border-info"><i class="fa-solid text-info fa-pen-to-square" onclick="onEdit(this)"></i></button>

                  <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
                </div>
              </div>
            </div>
  `;
  });
  commentContainer.innerHTML = result;
}

function onSubmit(eve) {
  eve.preventDefault();

  spinner.classList.remove("d-none");

  let newObj = {
    name: name.value,
    body: body.value,
    email: email.value,
    postId: postId.value,
  };

  fetch(postUrl, {
    method: "POST",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new error("data not find", "error");
      }
    })
    .then((res) => {
      newObj.id = res.id;
      creatSingleCard(newObj);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function creatSingleCard(newObj) {
  let div = document.createElement("div");
  div.className = "col-md-3 mt-3";
  div.id = newObj.id;
  div.innerHTML = `
        <div class="card shadow h-100 d-flex flex-column">
        <div class="card-header">
        <div data-toggle="tooltip" data-placement="top" title="${newObj.name}"><strong>${newObj.name}</strong></div>
        </div>
        <div class="card-body">
          <div><strong>Email : ${newObj.email}</strong></div>
          
          <div class="mt-4">${newObj.body}</div>

          <div><strong>${newObj.postId}</strong></div>
        </div>
        <div class="card-footer d-flex justify-content-between border-primary">
          <button class="btn btn-light  border-info"><i class="fa-solid text-info fa-pen-to-square" onclick="onEdit(this)"></i></button>

          <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
        </div>
      </div>
  
  `;
  snackbar(`New comment Add with ID ${newObj.id} successfully`);

  commentContainer.prepend(div);

  commentForm.reset();
}

function onEdit(ele) {
  let editId = ele.closest(".col-md-3").id;
  localStorage.setItem("editId", editId);

  let editUrl = `${postUrl}/${editId}`;

  fetch(editUrl, {
    method: "GET",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) return res.json();
    })
    .then((data) => {
      patchData(data);
      tooltip();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function patchData(data) {
  name.value = data.name;
  email.value = data.email;
  body.value = data.body;
  postId.value = data.postId;

  editBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  commentForm.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

function updateCard() {
  spinner.classList.remove("d-none");

  let updateId = localStorage.getItem("editId");

  let updateObj = {
    name: name.value,
    body: body.value,
    email: email.value,
    postId: postId.value,
  };

  let updateUrl = `${postUrl}/${updateId}`;

  fetch(updateUrl, {
    method: "PATCH",
    headers: {
      "content-type": "application/type",
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      }
    })
    .then((data) => {
      updateObj.id = data.id;
      updateOnUI(updateObj);
      commentForm.reset();
    })
    .catch((err) => {
      snackbar(err, "error");
    })
    .finally(() => {
      spinner.classList.add("d-none");
    });
}

function updateOnUI(updateObj) {
  let updateId = localStorage.getItem("editId");

  let div = document.getElementById(updateId);

  div.className = "col-md-3 mt-3";
  div.id = updateObj.id;
  div.innerHTML = `
        <div class="card shadow h-100 d-flex flex-column">
        <div class="card-header">
        <div data-toggle="tooltip" data-placement="top" title="${updateObj.name}"><strong>${updateObj.name}</strong></div>
        </div>
        <div class="card-body">
          <div><strong>Email : ${updateObj.email}</strong></div>
          
          <div class="mt-4">${updateObj.body}</div>

          <div><strong>${updateObj.postId}</strong></div>
        </div>
        <div class="card-footer d-flex justify-content-between border-primary">
          <button class="btn btn-light  border-info"><i class="fa-solid text-info fa-pen-to-square" onclick="onEdit(this)"></i></button>

          <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
        </div>
      </div>
  
  `;

  editBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");

  snackbar(`Comment update with ID ${updateObj.id} successfully`);

  div.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

function onDelete(ele) {
  spinner.classList.remove("d-none");

  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#00a2ff",
    cancelButtonColor: "rgb(255, 0, 0)",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let deleteId = ele.closest(".col-md-3").id;
      localStorage.setItem("deleteId", deleteId);

      let deleteUrl = `${postUrl}/${deleteId}`;

      fetch(deleteUrl, {
        method: "DELETE",
        header: {
          "content-type": "application/type",
        },
      })
        .then((res) => {
          if (res.ok) {
            return res.json();
          }
        })
        .then((data) => {
          removeCard(data);
        })
        .catch((err) => {
          snackbar(err, "error");
        })
        .finally(() => {
          spinner.classList.add("d-none");
        });
    } else {
      spinner.classList.add("d-none");
    }
  });
}

function removeCard(data) {
  let deleteId = localStorage.getItem("deleteId");
  document.getElementById(deleteId).remove();
}

commentForm.addEventListener("submit", onSubmit);

updateBtn.addEventListener("click", updateCard);
