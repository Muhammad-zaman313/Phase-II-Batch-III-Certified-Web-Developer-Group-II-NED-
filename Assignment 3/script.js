document.getElementById("userForm").addEventListener("submit", function (e) {
  
  // Stop page reload
  e.preventDefault();

  let userName = document.querySelector("#username").value;
  let country = document.querySelector("#countries").value;

  let gender = document.querySelector('input[name="gender"]:checked');
  gender = gender ? gender.value : "";

  let hobbies = document.querySelectorAll('input[name="hobbies"]:checked');
  let hobbyList = [];

  hobbies.forEach(function (hobby) {
    hobbyList.push(hobby.value);
  });

  // Display Section
  document.getElementById("main-title").textContent = "Personal Details";
  document.getElementById("name1").textContent = `Name: ${userName}`;
  document.getElementById("country1").textContent = `Country: ${country}`;
  document.getElementById("gender1").textContent = `Gender: ${gender}`;
  document.getElementById("hobbies1").textContent = `Hobbies: ${hobbyList.join(", ")}`;



  document.querySelector(".display-page").classList.add("show");

});