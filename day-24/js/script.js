
// const heading = document.querySelector("h1");
// const paragraph = document.querySelector("p");
// const button = document.querySelector("button");
// const list = document.querySelector("ul");
// const image = document.querySelector("img");

// heading.textContent = "New title";

// heading.style.color = "teal";

// heading.classList.toggle("highlight");

// image.src = "images/other.jpg";

// const item = document.createElement("li");

// item.textContent = "Learning JavaScript";

// list.append(item);



// mood changer

const heading = document.querySelector("h1");
const button = document.querySelector("button");

const moods = [
    {
        text: "I am feeling happy!",
        color: "lightyellow"
    },
    {
        text: "I am feeling relaxed!",
        color: "lightblue"
    },
    {
        text: "I am feeling energetic!",
        color: "lightgreen"
    },
    {
        text: "I am feeling romantic!",
        color: "pink"
    }
];

let currentMood = 0;

heading.textContent = moods[currentMood].text;
document.body.style.backgroundColor = moods[currentMood].color;

currentMood++;

if (currentMood === moods.length) {
    currentMood = 0;
}