const input = document.getElementById("recipe-id");
const getBtn = document.getElementById("get-btn");
const getStatus = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

//Post Elements
const dishInput = document.getElementById("dish-name");
const postBtn = document.getElementById("post-btn");
const postStatus = document.getElementById("post-status");
const savedArea = document.getElementById("saved");

//GET a recipe
//need async function to fetch data from the API and use await to wait for the response before continuing with the code.
async function getRecipe() {
  recipeArea.textContent = "";

  if (input.value === "") {
    getStatus.textContent = "Type a number first.";
    return;
  }

  try {
    getStatus.textContent = "Loading...";

    const response = await fetch(
      `https://dummyjson.com/recipes/${input.value}`,
    );
    //.value captures whatever users printed. The number typed in the box. input is the variable that points to the <input> element. .value is the property of that element that holds the text typed in.
    if (!response.ok) {
      getStatus.textContent = "No recipe found with that number. Try 1-50.";
      return;
    }
    const recipe = await response.json(); //helps us converts our response into a JS value that we can get info into.
    console.log(recipe); // recipe is now my info/object

    getStatus.textContent = "";

    const card = document.createElement("div"); //create a new div element to hold the recipe info
    card.className = "card p-3 mb-5 w-50"; //add classes to the div for styling

    const title = document.createElement("h2"); //create a new h2 element for the recipe name
    //title.className = "h4";
    title.textContent = recipe.name; //set the text of the h2 to the recipe name
    card.appendChild(title); //add the h2 to the card div

    const cuisine = document.createElement("p");
    cuisine.textContent = `Cuisine: ${recipe.cuisine}`; //${}pass value of recipe.cuisine into the string. ${} is a template literal that allows us to insert variables into strings.
    card.appendChild(cuisine);

    //add image to the card
    const img = document.createElement("img");
    img.src = recipe.image;
    img.alt = recipe.name;
    img.className = "rounded-2";
    card.appendChild(img);
    //card.prepend(img); //prepend adds the image to the top of the card instead of the bottom
    recipeArea.appendChild(card);

    input.value = "";
  } catch (error) {
    console.error(error);
    getStatus.textContent =
      "Can't reach the recipe server. Check your internet";
  }
}

getBtn.addEventListener("click", getRecipe);

//POST add a dish

async function addDish() {
  savedArea.textContent = "";

  if (dishInput.value === "") {
    postStatus.textContent = "Type a dish name first.";
    return;
  }
  try {
    postStatus.textContent = "Sending...";

    const response = await fetch("https://dummyjson.com/recipes/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: dishInput.value }),
    });

    const newDish = await response.json();
    console.log(newDish);
    postStatus.textContent = "";

    const message = document.createElement("p");
    message.className = "alert alert-success";
    message.textContent = `Added ${newDish.name} as recipe #${newDish.id} (practice server not really saved)`;
    savedArea.appendChild(message);

    dishInput.value = "";
  } catch (error) {
    console.error(error);
    postStatus.textContent = "Can't add a dish. Check your internet";
  }
}

postBtn.addEventListener("click", addDish);
