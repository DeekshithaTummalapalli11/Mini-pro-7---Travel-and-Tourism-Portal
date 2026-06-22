<script>

const params = new URLSearchParams(window.location.search);
const place = params.get("place");

const data = {

maldives:{
title:"🏝 Maldives",
image:"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200",
description:"The Maldives is famous for crystal-clear waters, luxury resorts, water villas, scuba diving, and beautiful beaches.",
attractions:["Male City","Vaadhoo Island","Maafushi Beach"],
activities:["Scuba Diving","Snorkeling","Jet Skiing"],
season:"November to April",
price:"₹85,000",
duration:"5 Days / 4 Nights",
hotel:"4-Star Beach Resort",
transport:"Round Trip Flight Included",
rating:"⭐⭐⭐⭐⭐ 4.8/5",
currency:"Maldivian Rufiyaa (MVR)",
language:"Dhivehi",
food:"Garudhiya Seafood"
},

paris:{
title:"🗼 Paris",
image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
description:"Paris is known for the Eiffel Tower, Louvre Museum, fashion, culture, and romantic atmosphere.",
attractions:["Eiffel Tower","Louvre Museum","Notre Dame Cathedral"],
activities:["River Cruise","Shopping","Museum Tour"],
season:"April to June",
price:"₹95,000",
duration:"6 Days / 5 Nights",
hotel:"4-Star City Hotel",
transport:"Round Trip Flight Included",
rating:"⭐⭐⭐⭐⭐ 4.9/5",
currency:"Euro (€)",
language:"French",
food:"Croissant"
},

switzerland:{
title:"🏔 Switzerland",
image:"https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=1200",
description:"Switzerland offers stunning Alps, skiing, lakes, mountains, and beautiful cities.",
attractions:["Interlaken","Zurich","Jungfraujoch"],
activities:["Skiing","Mountain Trekking","Sightseeing"],
season:"May to September",
price:"₹1,20,000",
duration:"7 Days / 6 Nights",
hotel:"5-Star Mountain Resort",
transport:"Flights + Local Transport",
rating:"⭐⭐⭐⭐⭐ 4.9/5",
currency:"Swiss Franc (CHF)",
language:"German, French",
food:"Swiss Chocolate & Fondue"
},

dubai:{
title:"🕌 Dubai",
image:"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200",
description:"Dubai is famous for Burj Khalifa, luxury shopping, desert safaris, and modern architecture.",
attractions:["Burj Khalifa","Palm Jumeirah","Dubai Mall"],
activities:["Desert Safari","Yacht Cruise","Shopping"],
season:"November to March",
price:"₹70,000",
duration:"4 Days / 3 Nights",
hotel:"4-Star Luxury Hotel",
transport:"Round Trip Flight Included",
rating:"⭐⭐⭐⭐⭐ 4.7/5",
currency:"UAE Dirham (AED)",
language:"Arabic, English",
food:"Shawarma"
}

};

const placeData = data[place];

if(placeData){

document.getElementById("title").innerText = placeData.title;
document.getElementById("placeImage").src = placeData.image;
document.getElementById("description").innerText = placeData.description;

document.getElementById("attractions").innerHTML =
placeData.attractions.map(item => `<li>${item}</li>`).join("");

document.getElementById("activities").innerHTML =
placeData.activities.map(item => `<li>${item}</li>`).join("");

document.getElementById("season").innerText = placeData.season;
document.getElementById("price").innerText = placeData.price;
document.getElementById("duration").innerText = placeData.duration;
document.getElementById("hotel").innerText = placeData.hotel;
document.getElementById("transport").innerText = placeData.transport;
document.getElementById("rating").innerText = placeData.rating;

if(document.getElementById("currency"))
document.getElementById("currency").innerText = placeData.currency;

if(document.getElementById("language"))
document.getElementById("language").innerText = placeData.language;

if(document.getElementById("food"))
document.getElementById("food").innerText = placeData.food;

}else{

document.getElementById("title").innerText = "Destination Not Found";

}

</script>