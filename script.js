function askFunc(){
  let answer = prompt("Are you wearing your school ID?", "Yes or No");
  let text = answer.toLowerCase();
  if(text == "yes"){
    document.getElementById("prom").innerHTML = "Welcome to the event!";
  }
  else{
  }
}

askFunc();
//second 
function askFunc2(){
  let answer = prompt("Choose A, B, or C:", "A/B/C");
  let text = answer.toUpperCase();
  switch(text){
    case "A":
      document.getElementById("case").innerHTML = "1GB for 1 day";
      break;
    case "B":
      document.getElementById("case").innerHTML = "5GB for 7 days";
      break;
    case "C":
      document.getElementById("case").innerHTML = "10GB for 30 days";
      break;
    default:
      document.getElementById("case").innerHTML = "Invalid";
  }
}

askFunc2();
//third
function askFunc3(){
  let answer = prompt("Enter your score", "0 - 100");
  let text = answer;
  if(text >= 90 && text <= 100){
    document.getElementById("remark").innerHTML = "Excellent";
  }
  else if(text >= 75 && text <= 89){
    document.getElementById("remark").innerHTML = "Good job";
  }
  else if(text >= 60 && text <= 74){
    document.getElementById("remark").innerHTML = "You passed";
  }
  else if(text < 60 && text >= 0){
    document.getElementById("remark").innerHTML = "You need to review";
  }
  else{
    document.getElementById("remark").innerHTML = "Invalid Score";
  }
}

askFunc3();
//fourth
function askFunc4(){
  let answer = prompt("Are a student?", "Yes or No");
  let answer2 = prompt("Are a senior citizen?", "Yes or No");
  let text1 = answer.toLowerCase();
  let text2 = answer2.toLowerCase();
  if(text1 == "yes" || text2 == "yes"){
    document.getElementById("age").innerHTML = "You will get discounted fare.";
  }
  else{
    document.getElementById("age").innerHTML = "You will pay regular fare.";
  }
}

askFunc4();
//fifth
function askFunc5(){
  let name = prompt("Enter your full name:", "Juan Dela Cruz");
  finalName = name.toUpperCase();
  let vowelNumber = 0;
  for (let i = 0; i < finalName.length; i++) { 
    if(finalName[i] == "A" || finalName[i] == "E" || finalName[i] == "I" || finalName[i] == "O" || finalName[i] == "U"){
      vowelNumber += 1;
    }
  }
  document.getElementById("vowels").innerHTML = vowelNumber;
}
askFunc5();
//sixth
function askFunc6(){
  let name = prompt("Enter your username:", "uno_d3l4cruz");
  let hasSpace = false;
  for (let i = 0; i < name.length; i++) { 
    if(name[i] === " "){
      hasSpace = true;
      if(hasSpace = true){
        document.getElementById("try").innerHTML = "Username must not contain spaces.";
      }
      else if(name.length < 6){
        document.getElementById("try").innerHTML = "Username must be at least 6 characters.";
      }
      else{
        document.getElementById("try").innerHTML = "Valid username.";
      }
    }
  }
}
askFunc6();
//seventh
function askFunc7(){
  let attempts = 0;
  while (attempts < 3) {
    let pass = prompt("Enter login attempt:", "Password");
    if(pass === "Grade9JS"){
      document.getElementById("let").innerHTML = "Login succesful.";
      return;
    }
    else{
      attempts += 1;
    }
  }
  if (attempts === 3){
    document.getElementById("let").innerHTML = "Account locked.";
  }
}
askFunc7();
























