// ======================
// EXERCISE 1
// ======================

console.log("Welcome to the Community Portal");

alert("Page is fully loaded!");


// ======================
// EXERCISE 2
// ======================

const eventName = "Tech Fest 2026";
const eventDate = "10 June 2026";

let availableSeats = 100;

console.log(`Event: ${eventName} on ${eventDate}`);

availableSeats--;

console.log(`Seats Left: ${availableSeats}`);


// ======================
// EXERCISE 3
// ======================

const events = [

    {
        name: "Music Fest",
        seats: 10,
        isPast: false
    },

    {
        name: "Hackathon",
        seats: 0,
        isPast: false
    },

    {
        name: "Dance Show",
        seats: 25,
        isPast: true
    }

];

events.forEach(function(event){

    if(event.isPast){

        console.log(`${event.name} is a past event`);

    }

    else if(event.seats <= 0){

        console.log(`${event.name} is full`);

    }

    else{

        console.log(`${event.name} is available`);

    }

});


try{

    let seats = 0;

    if(seats <= 0){

        throw new Error("No seats available");

    }

    console.log("Registration Successful");

}

catch(error){

    console.log(error.message);

}


// ======================
// EXERCISE 4
// ======================

function addEvent(name, category){

    const event = {

        name: name,
        category: category

    };

    console.log("Event Added:", event);

}

function registerUser(userName, eventName){

    console.log(`${userName} registered for ${eventName}`);

}

function filterEventsByCategory(eventsList, callback){

    return eventsList.filter(callback);

}

const eventsList = [

    { name: "Music Fest", category: "Music" },

    { name: "Hackathon", category: "Tech" },

    { name: "Dance Show", category: "Dance" }

];

const musicEvents = filterEventsByCategory(

    eventsList,

    function(event){

        return event.category === "Music";

    }

);

console.log(musicEvents);


function registrationTracker(){

    let totalRegistrations = 0;

    return function(){

        totalRegistrations++;

        console.log(`Total Registrations: ${totalRegistrations}`);

    };

}

const track = registrationTracker();

track();
track();
track();

addEvent("Coding Contest", "Tech");

registerUser("Iqu", "Hackathon");


// ======================
// EXERCISE 5
// ======================

function Event(name, date, seats){

    this.name = name;
    this.date = date;
    this.seats = seats;

}

Event.prototype.checkAvailability = function(){

    if(this.seats > 0){

        console.log(`${this.name} is available`);

    }

    else{

        console.log(`${this.name} is full`);

    }

};

const communityEvent1 = new Event(
    "Music Fest",
    "10 June 2026",
    50
);

const communityEvent2 = new Event(
    "Hackathon",
    "15 June 2026",
    0
);

communityEvent1.checkAvailability();

communityEvent2.checkAvailability();

console.log(Object.entries(communityEvent1));
// ======================
// EXERCISE 6
// ======================

const communityEvents = [

    {
        name: "Music Fest",
        category: "Music"
    },

    {
        name: "Hackathon",
        category: "Tech"
    },

    {
        name: "Dance Show",
        category: "Music"
    }

];


// push()

communityEvents.push({
    name: "Baking Workshop",
    category: "Food"
});

console.log("After Push:");
console.log(communityEvents);


// filter()

const musicEventsOnly = communityEvents.filter(function(event){

    return event.category === "Music";

});

console.log("Music Events:");
console.log(musicEventsOnly);


// map()

const displayCards = communityEvents.map(function(event){

    return `Workshop on ${event.name}`;

});

console.log("Formatted Cards:");
console.log(displayCards);
// ======================
// EXERCISE 7
// ======================

const container = document.querySelector("#eventContainer");

communityEvents.forEach(function(event){

    const card = document.createElement("div");

    card.innerHTML = `
        <h3>${event.name}</h3>
        <p>${event.category}</p>
    `;

    container.appendChild(card);

});
// ======================
// EXERCISE 8
// ======================

const registerBtn = document.querySelector("#registerBtn");

if(registerBtn){

    registerBtn.onclick = function(){

        alert("Registration Successful!");

    };

}
// ======================
// EXERCISE 9
// ======================

fetch("https://jsonplaceholder.typicode.com/users")

.then(function(response){

    return response.json();

})

.then(function(data){

    console.log("Fetched Data:");
    console.log(data);

})

.catch(function(error){

    console.log("Error:", error);

});
async function fetchEvents(){

    try{

        console.log("Loading...");

        const response =
        await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const data =
        await response.json();

        console.log(data);

    }

    catch(error){

        console.log(error);

    }

}

fetchEvents();
// ======================
// EXERCISE 10
// Modern JavaScript Features
// ======================

// default parameter

function showEvent(name = "Community Meetup") {
    console.log(name);
}

showEvent();

// object

const eventDetails = {
    name: "Music Fest",
    date: "10 June",
    location: "Bhopal"
};

// destructuring

const {
    name,
    date,
    location: eventLocation
} = eventDetails;

console.log(name);
console.log(date);
console.log(eventLocation);

// Exercise 10 code here


// ======================
// EXERCISE 11
// ======================

const form = document.getElementById("registerationForm");

if(form){

    form.addEventListener("submit", function(event){

        event.preventDefault();

        alert("Registration Successful");

    });

}
// ======================
// EXERCISE 12
// ======================

function submitData(){

    fetch("https://jsonplaceholder.typicode.com/posts", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: "Iqu",
            event: "Music Fest"
        })

    })

    .then(response => response.json())

    .then(data => {

        console.log("Data Submitted Successfully");
        console.log(data);

        alert("Data Submitted Successfully");

    })

    .catch(error => {

        console.log("Error:", error);

    });

}

// Call function
submitData();
// ======================
// EXERCISE 13
// ======================

let testValue = 100;

console.log("Testing Debugging");

console.log(testValue);

// EXERCISE 14

$(document).ready(function () {

    $("#registerBtn").click(function () {
        console.log("Register button clicked using jQuery");
    });

    $("h2").fadeIn(1000).fadeOut(1000).fadeIn(1000);

});

console.log("Benefit of React/Vue: Reusable components and easier state management.");