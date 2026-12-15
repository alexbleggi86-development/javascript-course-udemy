// the switch statement
// to compare one value to multiple different options.

const day = "thursday";

switch (day) {
  case "monday": // switch uses strict comparison: day === "monday"
    console.log("monday");
    break; // break stops the switch; without it, the code keeps running into the next case
  case "tuesday":
    console.log("tuesday");
    break;
  // cases without break are grouped: "wednesday" and "thursday" run the same code
  case "wednesday":
  case "thursday":
    console.log("wednesday and thursday");
    break;
  case "friday":
    console.log("friday");
    break;
  // default runs when no case matches (like a final else)
  default:
    console.log("not a valid day");
}

// result: wednesday and thursday
