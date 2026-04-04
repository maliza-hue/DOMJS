const mainHeading = document.querySelector("#main-heading");
console.log(mainHeading);

const introParagraph = document.querySelector(".intro-paragraph");
console.log(introParagraph);

const allParagraphs = document.querySelectorAll(".intro-paragraph");
console.log(allParagraphs);

//selecting the second paragraph options
const secondParagraph = allParagraphs[1];
console.log(secondParagraph);

const secondParagraphByNthChild = document.querySelector("p:nth-child(2)");
console.log(secondParagraphByNthChild);

// Using getElementById
const mainHeadingById = document.getElementById("main-heading");
console.log(mainHeadingById)

const introParagraphsByClassName = document.getElementsByClassName("intro-paragraph");
console.log(introParagraphsByClassName);

//Manipulating the DOM
mainHeading.textContent = "Hello, JavaScript in the DOM!";
mainHeading.style.color = "blue";
mainHeading.style.fontSize = "36px";

//Event Handling
// Examples of events
//1. Click event, 2. Mouseover event, 3. Keydown event
// 4. Form submit event, 5. input event
const changeButton = document.querySelector("#change-paragraph");
changeButton.addEventListener("click", function () {
    secondParagraph.textContent = "The paragraph has been changed!";
    secondParagraph.style.color = "pink";
    secondParagraph.style.fontSize = "20px";
})