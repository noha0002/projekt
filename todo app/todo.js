const todoText = document.querySelector("#todo-text");
const todoBtn = document.querySelector(".knap");
const todoContainer = document.querySelector(".todo-container");
const todoArr = [];


 let filterActive = "ALL";

todoBtn.addEventListener("click", submitTodo);
todoText.addEventListener("submit", () => {
  submitTodo();
});

function submitTodo() {
  const todoObj = {
    text: todoText.value,
    done: false,
    id: crypto.randomUUID(),
  };

  todoArr.push(todoObj);
  todoText.value = "";
  showTaskArr();
}

function showTaskArr(AddArr = todoArr) {
  todoContainer.innerHTML = "";

  AddArr.forEach((input) => {
    todoContainer.innerHTML += `
      <ul>
        <span class="star">${input.done ? "⭐" : "☆"}</span>
        ${input.text}
        <span class="slet"></span>
        <hr>
      </ul>
    `;
  });

  const stars = document.querySelectorAll(".star");
  
  stars.forEach((star, StarDone) => {
    star.addEventListener("click", () => {
      todoArr[StarDone].done = !todoArr[StarDone].done;
       

      if (filterActive === "done") {
        const doneTasks = todoArr.filter((task) => task.done); 
        showTaskArr(doneTasks);
      } else {
        showTaskArr(todoArr);
      }
    });
  });

  
  const deleteBtns = document.querySelectorAll(".slet");
 deleteBtns.forEach((btn, Trash) => {
   btn.addEventListener("click", () => {
     todoArr.splice(Trash, 1);
     showTaskArr();
   });
 });
}


document.querySelectorAll("#filter button").forEach((button) => {
  button.addEventListener("click", showFiltered);
});

function showFiltered() {
  filterActive = this.id;

  if (filterActive === "ALL") {
    showTaskArr(todoArr);
  } else if (filterActive === "done") {
    showTaskArr(todoArr.filter((task) => task.done));
  }
}
