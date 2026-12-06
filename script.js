const input = document.getElementById("recipe-id");
const getBtn = document.getElementById("get-btn");
const getStatus = document.getElementById("status");
const recipeArea = document.getElementById("recipe");

//need async function to fetch data from the API and use await to wait for the response before continuing with the code.
async function getRecipe() {
    recipeArea.textContent = "";

    const response = await fetch(`https://dummyjson.com/recipes/${input.value}`);
    //.value captures whatever users printed. The number typed in the box. input is the variable that points to the <input> element. .value is the property of that element that holds the text typed in.
  const recipe = await response.json(); //helps us converts our response into a JS value that we can get info into.
  console.log(recipe);   // recipe is now my info/object 

  const card = document.createElement("div"); //create a new div element to hold the recipe info
  card.className = "card p-3 mb-5 w-50"; //add classes to the div for styling

  const title = document.createElement("h2"); //create a new h2 element for the recipe name
  //title.className = "h4";
  title.textContent = recipe.name; //set the text of the h2 to the recipe name
  card.appendChild(title); //add the h2 to the card div


const cuisine = document.createElement("p");
cuisine.textContent = `Cuisine: ${recipe.cuisine}`;//${}pass value of recipe.cuisine into the string. ${} is a template literal that allows us to insert variables into strings.
card.appendChild(cuisine);

//add image to the card
const img = document.createElement("img");
img.src = recipe.image;
img.alt = recipe.name;
img.className = "rounded-2";
card.appendChild(img);
//card.prepend(img); //prepend adds the image to the top of the card instead of the bottom
recipeArea.appendChild(card);


  
}

input.value = "";

  getBtn.addEventListener("click", getRecipe);



