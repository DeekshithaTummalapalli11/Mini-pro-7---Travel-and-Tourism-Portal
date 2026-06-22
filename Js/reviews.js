document.getElementById("reviewForm").addEventListener("submit",function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const destination = document.getElementById("destination").value;
const review = document.getElementById("review").value;

localStorage.setItem("reviewName",name);
localStorage.setItem("reviewDestination",destination);
localStorage.setItem("reviewText",review);

alert("Review Submitted Successfully!");

this.reset();

});