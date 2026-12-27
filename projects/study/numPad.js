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
	input.value += id;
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

