const params = new URLSearchParams(window.location.search);
const packageType = params.get("package");

const data = {

silver:{
name:"🥈 Silver Package",
price:"₹25,000",
duration:"3 Days / 2 Nights",
rating:"4.5/5",
hotel:"3-Star Hotel",
meals:"Breakfast Included",
transport:"AC Bus",
places:["Goa","Mumbai"],
activities:["Beach Visit","City Tour"],
highlights:"Budget-friendly package suitable for families and students."
},

gold:{
name:"🥇 Gold Package",
price:"₹45,000",
duration:"5 Days / 4 Nights",
rating:"4.7/5",
hotel:"4-Star Hotel",
meals:"Breakfast & Dinner",
transport:"Flight + Local Transport",
places:["Dubai","Abu Dhabi"],
activities:["Desert Safari","Shopping Tour"],
highlights:"Perfect balance of luxury and affordability."
},

platinum:{
name:"💎 Platinum Package",
price:"₹70,000",
duration:"7 Days / 6 Nights",
rating:"4.9/5",
hotel:"5-Star Resort",
meals:"All Meals Included",
transport:"Flight + Private Cab",
places:["Switzerland","Paris"],
activities:["Skiing","Cruise","Sightseeing"],
highlights:"Premium luxury package with exclusive experiences."
}

};

const p = data[packageType];

document.getElementById("packageName").innerText = p.name;
document.getElementById("price").innerText = p.price;
document.getElementById("duration").innerText = p.duration;
document.getElementById("rating").innerText = p.rating;
document.getElementById("hotel").innerText = p.hotel;
document.getElementById("meals").innerText = p.meals;
document.getElementById("transport").innerText = p.transport;
document.getElementById("highlights").innerText = p.highlights;

document.getElementById("places").innerHTML =
p.places.map(item => `<li>${item}</li>`).join("");

document.getElementById("activities").innerHTML =
p.activities.map(item => `<li>${item}</li>`).join("");