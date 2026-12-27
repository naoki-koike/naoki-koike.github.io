let gameInPlay = true;

// This function prints text out to the terminal
function print(place, text) {
	const prompt = document.getElementById(place);
	const line = document.createElement('div');
	line.innerHTML = "<p>" + text + "</p>";
	prompt.appendChild(line);
}
// This function prints text out to the terminal
function clean(place){
	const line = document.getElementById(place);
	line.innerHTML= '';
}
// This lets the user type input.
document.getElementById('user-input').addEventListener('keypress', function(e) {
 	if (e.key === 'Enter') {
        	const input = this.value.trim();
        	this.value = '';
		processInput(input)
	}
});


// Timer
let timerId;
let t=0;
function addTime(){
	t += 1;
	return t;
}
function timer(){
	timerId = setInterval(() => {
		addTime();
		clean("time");
		print("time", "Current Time: <span class='number'>" + t + "</span>");
	}, 1000);
}

// Pausing
function pauseTimer() {
	if (gameInPlay === true) {
        	clearInterval(timerId);
        	gameInPlay = false;
		document.getElementById("user-input").disabled = true;
		document.getElementById("user-input").placeholder = "";
		print("line", "TIMER PAUSED");
	} else {
		clean("line");
		document.getElementById("user-input").disabled = false;
		document.getElementById("user-input").placeholder = "Type Answer...";	
		timerId = setInterval(() => {
		addTime();
            	clean("time");
            	print("time", "Current Time: <span class='number'>" + t + "</span>");}, 1000);
            	gameInPlay = true;

	}
}
const time = document.getElementById("time");
time.addEventListener("click", pauseTimer);


function typeByPress(id) {
	const input = document.getElementById("user-input");

    if (id === "delete") {
        input.value = input.value.slice(0, -1);

    } else if (id === "enter") {
        const answer = input.value;
        input.value = "";
        processInput(answer);

    } else {
		const numbers = {
    		zero: "0",
    		one: "1",
    		two: "2",
    		three: "3",
    		four: "4",
    		five: "5",
    		six: "6",
    		seven: "7",
    		eight: "8",
    		nine: "9"
		};
	const number = numbers[id] ?? "";
	input.value += number;
    }
}

const buttons = [
    "zero", "one", "two", "three", "four",
    "five", "six", "seven", "eight", "nine",
    "delete", "enter"
];

buttons.forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
        typeByPress(id);
    });
});


// Variables
let nq = Number(prompt("How many questions do you want to answer?", 15));
 
let a = Math.floor(Math.random() * 100);
let b = Math.floor(Math.random() * 100);
let c = 0;

// Code
function processInput(input){
	if (Number(input) === a+b) {
		clean("prompt");
		a = Math.floor(Math.random() * 100);
		b = Math.floor(Math.random() * 100);
		c+=1
		problem()
		clean("count")
		print("count", "Questions Answered: <span class='number'> " + c + "  /  " + nq + "</span>");
	}else{
		print("prompt", "WRONG, Try Again: ");
	}
	if (c==nq){
		alert("Congrats, You Finished! Questions: " + c + ", Duration: " + t +" seconds");
	}
}

function problem(){
	print("prompt", `${a} + ${b} = `);
}

timer();
problem();
print("count", "Questions Answered: <span class='number'>" + c + "  /  " + nq + "</span>");