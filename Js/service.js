const params = new URLSearchParams(window.location.search);
const service = params.get("service");

const data = {

flight:{
name:"✈ Flight Booking",
price:"From ₹5,999",
rating:"⭐⭐⭐⭐⭐ 4.8/5",
availability:"24/7 Available",
description:"Book domestic and international flights at affordable prices with instant confirmation.",
benefits:[
"Best Price Guarantee",
"Instant Ticket Booking",
"24/7 Customer Support",
"Easy Cancellation"
]
},

hotel:{
name:"🏨 Hotel Reservation",
price:"From ₹2,499",
rating:"⭐⭐⭐⭐⭐ 4.7/5",
availability:"Worldwide Hotels",
description:"Choose from luxury resorts, business hotels, and budget stays across the world.",
benefits:[
"Luxury & Budget Options",
"Free Cancellation",
"Verified Hotels",
"Exclusive Discounts"
]
},

pickup:{
name:"🚕 Airport Pickup",
price:"From ₹999",
rating:"⭐⭐⭐⭐⭐ 4.6/5",
availability:"Available in Major Cities",
description:"Comfortable airport pickup and drop services with professional drivers.",
benefits:[
"On-Time Pickup",
"Professional Drivers",
"Safe Travel",
"24/7 Service"
]
},

guide:{
name:"🗺 Tour Guide",
price:"From ₹1,499",
rating:"⭐⭐⭐⭐⭐ 4.9/5",
availability:"Available at Top Destinations",
description:"Experienced local guides to make your trip informative and memorable.",
benefits:[
"Local Expertise",
"Multilingual Guides",
"Personalized Tours",
"Cultural Insights"
]
}

};

const s = data[service];

document.getElementById("serviceName").innerText = s.name;
document.getElementById("price").innerText = s.price;
document.getElementById("rating").innerText = s.rating;
document.getElementById("availability").innerText = s.availability;
document.getElementById("description").innerText = s.description;

document.getElementById("benefits").innerHTML =
s.benefits.map(item => `<li>${item}</li>`).join("");