let formSubmit = document.querySelector("#registrationForm");
let fullName = document.querySelector("#fullName");
let fullNameError = document.createElement("p");
document.querySelector(".name-field").appendChild(fullNameError);

//Full Name Code Started......
formSubmit.addEventListener("submit", function (FormDetail) {
  FormDetail.preventDefault();
  let fullNameCheck = fullName.value.trim();
  let isvalid = true;

  if (fullNameCheck === "") {
    fullNameError.textContent = "Full Name is required";
    fullNameError.style.color = "red";
    isvalid = false;
  } else if (fullNameCheck.length < 3) {
    fullNameError.textContent = "Name must be at least 3 characters long";
    fullNameError.style.color = "red";
    isvalid = false;
  } else {
    let nameRegex = /^[a-zA-Z ]+$/;
    let NameAns = nameRegex.test(fullNameCheck);
    if (!NameAns) {
      fullNameError.textContent = "Only alphabets and spaces are allowed";
      fullNameError.style.color = "red";
      isvalid = false;
    }
    if (isvalid) {
      fullNameError.textContent = "Valid Name";
      fullNameError.style.color = "green";
    }
  }
});//Full Name Code Close...
