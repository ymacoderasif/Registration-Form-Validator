let formSubmit = document.querySelector("#registrationForm");
let fullName = document.querySelector("#fullName");
let fullNameError = document.createElement("p");
document.querySelector(".name-field").appendChild(fullNameError);
let profilePhoto = document.querySelector(".photo-section");
let profilePhotoError = document.createElement("p");
profilePhoto.appendChild(profilePhotoError);
let Constituencyinput = document.querySelector("#constituency");
let constituencyError = document.createElement("p");
Constituencyinput.parentElement.appendChild(constituencyError);
let Politicalparty = document.querySelector("#party");
let PoliticalpartyError = document.createElement("p");
Politicalparty.parentElement.appendChild(PoliticalpartyError);
let PositionSelected = document.querySelector("#position");
let PositionError = document.createElement("p");
PositionSelected.parentElement.appendChild(PositionError);
let DateOfbirth = document.querySelector("#dob");
let DateOfbirthError = document.createElement("p");
DateOfbirth.parentElement.appendChild(DateOfbirthError);
let genderSelect = document.querySelector(".gender-options");
let GenderError = document.createElement("p");
genderSelect.parentElement.appendChild(GenderError);
let visionMission = document.querySelector("#vision");
let visionMissionError = document.createElement("p");
visionMission.parentElement.appendChild(visionMissionError);
let educationInput = document.querySelectorAll(
  ".education-box input[type='text']",
);
let Degree = educationInput[0];
let Collage = educationInput[1];
let DegreeError = document.createElement("p");
Degree.parentElement.appendChild(DegreeError);
let CollageError = document.createElement("p");
Collage.parentElement.appendChild(CollageError);
let GraduationYear = document.querySelector(
  ".education-box input[type='number']",
);
let GraduationYearError = document.createElement("p");
GraduationYear.parentElement.appendChild(GraduationYearError);

let profilePhotoInput = document.querySelector("#profilePhoto");
let allowedType = ["image/jpeg", "image/jpg", "image/png"];

//Profile Photo Code Started.....
profilePhotoInput.addEventListener("change", function () {
  if (profilePhotoInput.files.length === 0) {
    profilePhotoError.textContent = "";
  } else {
    let files = profilePhotoInput.files[0];
    if (!allowedType.includes(files.type)) {
      profilePhotoError.textContent = "Invalid Image";
      profilePhotoError.style.color = "red";
    } else if (files.size > 2 * 1024 * 1024) {
      profilePhotoError.textContent = "File size must be under 2MB";
      profilePhotoError.style.color = "red";
      profilePhotoInput.value = "";
    } else {
      profilePhotoError.textContent = "Valid Image";
      profilePhotoError.style.color = "green";
    }
  }
}); //Profile Code End....

//Full Name Code Started......
formSubmit.addEventListener("submit", function (FormDetail) {
  FormDetail.preventDefault();
  let fullNameCheck = fullName.value.trim();
  let isvalid = true;
  let isformValid = true;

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
}); //Full Name Code Close...

//Constituency Validation Code Started....
Constituencyinput.addEventListener("input", function () {
  let constituencyCheck = Constituencyinput.value.trim();
  let constituencyisValue = true;
  if (constituencyCheck === "") {
    constituencyError.textContent = "Enter a Constituency";
    constituencyError.style.color = "red";
    constituencyisValue = false;
  } else {
    if (constituencyCheck.length < 2) {
      constituencyError.textContent =
        "Constituency must be at least 2 characters long";
      constituencyError.style.color = "red";
      constituencyisValue = false;
    } else {
      let constituencyRegex = /^[a-zA-Z -]+$/;
      let ConstituencyAnswer = constituencyRegex.test(constituencyCheck);
      if (!ConstituencyAnswer) {
        constituencyError.textContent =
          "Only letters, spaces, and hyphens are allowed.";
        constituencyError.style.color = "red";
        constituencyisValue = false;
      }
    }

    if (constituencyisValue) {
      constituencyError.textContent = "Valid Constituency";
      constituencyError.style.color = "green";
    }
  }
}); //Constituency Validation Code End.....

//Political Party Functionality Code Started...
Politicalparty.addEventListener("change", function () {
  let PoliticalValue = true;
  if (Politicalparty.value === "") {
    PoliticalpartyError.textContent = "Please select a political party.";
    PoliticalpartyError.style.color = "red";
    PoliticalValue = false;
  } else {
    PoliticalpartyError.textContent = "";
  }

  if (PoliticalValue) {
    PoliticalpartyError.textContent = `${Politicalparty.value} Party Selected`;
    PoliticalpartyError.style.color = "green";
  }
}); //Political Party Code End...

//Position Functionality Code Started...
PositionSelected.addEventListener("change", function () {
  let PositionIsvalue = true;
  if (PositionSelected.value === "") {
    PositionError.textContent = "Please select a position.";
    PositionError.style.color = "red";
    PositionIsvalue = false;
  } else {
    PositionError.textContent = "";
  }
  if (PositionIsvalue) {
    PositionError.textContent = `${PositionSelected.value} Selected`;
    PositionError.style.color = "green";
  }
}); //Position Functionality Code end...

//Date of birth Functionality code Started....
DateOfbirth.addEventListener("change", function () {
  let dobDate = new Date(DateOfbirth.value);
  let currentDate = new Date();
  let DateOfbirthisValue = true;
  if (DateOfbirth.value === "") {
    DateOfbirthError.textContent = "Date of Birth is required";
    DateOfbirthError.style.color = "red";
    DateOfbirthisValue = false;
  } else if (dobDate > currentDate) {
    DateOfbirthError.textContent = "Future date is not allowed.";
    DateOfbirthError.style.color = "red";
    DateOfbirthisValue = false;
  } else {
    let minimumAge = new Date();
    minimumAge.setFullYear(currentDate.getFullYear() - 18);
    if (dobDate > minimumAge) {
      DateOfbirthError.textContent = "You must be at least 18 years old.";
      DateOfbirthError.style.color = "red";
      DateOfbirthisValue = false;
    } else {
      DateOfbirthError.textContent = "";
    }
  }

  if (DateOfbirthisValue) {
    DateOfbirthError.textContent = "Valid DOB";
    DateOfbirthError.style.color = "green";
  }
}); //DOB functionality Code End....

//Gender functionality Code Started...
document.querySelectorAll('input[name="gender"]').forEach(function (radio) {
  radio.addEventListener("change", function () {
    let selectGender = document.querySelector('input[name="gender"]:checked');

    if (!selectGender) {
      GenderError.textContent = "Plese Select Your Gender";
      GenderError.style.color = "red";
    } else {
      GenderError.textContent = `${selectGender.value} Selected`;
      GenderError.style.color = "green";
    }
  });
});

//Vision Mission Code Started...
visionMission.addEventListener("input", function () {
  const value = visionMission.value;
  const trimmedVisionValue = value.trim();
  if (value === "") {
    visionMissionError.textContent = "Vision & Mission is required.";
    visionMissionError.style.color = "red";
  } else if (trimmedVisionValue === "") {
    visionMissionError.textContent =
      "Vision & Mission cannot contain only spaces.";
    visionMissionError.style.color = "red";
  } else if (value.length < 20) {
    visionMissionError.textContent = "Minimum 20 characters are required.";
    visionMissionError.style.color = "red";
  } else if (value.length > 500) {
    visionMissionError.textContent = "Maximum 500 characters are allowed.";
    visionMissionError.style.color = "red";
  } else {
    visionMissionError.textContent = "Valid Vision & Mission";
    visionMissionError.style.color = "green";
  }
}); //Vision & Mission Code End...

//Degree Validation Code Started.....
Degree.addEventListener("input", function () {
  const degreevalue = Degree.value;
  const DegreeTrimmed = degreevalue.trim();

  if (degreevalue === "") {
    DegreeError.textContent = "Degree is required.";
    DegreeError.style.color = "red";
  } else if (DegreeTrimmed === "") {
    DegreeError.textContent = "Degree cannot contain only spaces.";
    DegreeError.style.color = "red";
  } else if (degreevalue.length < 2) {
    DegreeError.textContent = "Degree must be at least 2 characters.";
    DegreeError.style.color = "red";
  } else {
    DegreeError.textContent = "Valid Degree";
    DegreeError.style.color = "green";
  }
}); //Degree code End...

//Collage Functionality code Started....
Collage.addEventListener("input", function () {
  const collageValue = Collage.value;
  const collageTrimmed = collageValue.trim();
  if (collageValue === "") {
    CollageError.textContent = "College / University is required";
    CollageError.style.color = "red";
  } else if (collageTrimmed === "") {
    CollageError.textContent =
      "College / University cannot contain only spaces.";
    CollageError.style.color = "red";
  } else if (collageValue.length < 3) {
    CollageError.textContent = "Minimum 3 characters are required.";
    CollageError.style.color = "red";
  } else {
    CollageError.textContent = "Valid College Name";
    CollageError.style.color = "green";
  }
}); //Collage Code End...

//Graduation Year Code Started...
GraduationYear.addEventListener("input", function () {
  let GraduationCurrentyear = new Date().getFullYear();
  let GraduationyearCompleted = Number(GraduationYear.value);
  const GraduationValue = GraduationYear.value;
  const GraduationTrimmed = GraduationValue.trim();

  if (GraduationValue === "") {
    GraduationYearError.textContent = "Graduation Year is required.";
    GraduationYearError.style.color = "red";
  } else if (GraduationValue.length !== 4) {
    GraduationYearError.textContent = "Enter a valid 4-digit year";
    GraduationYearError.style.color = "red";
  } else if (isNaN(GraduationyearCompleted)) {
    GraduationYearError.textContent = "Only Numbers Allowed";
    GraduationYearError.style.color = "red";
  } else if (GraduationyearCompleted > GraduationCurrentyear) {
    GraduationYearError.textContent = "Future year is not allowed.";
    GraduationYearError.style.color = "red";
  } else {
    GraduationYearError.textContent = "Valid";
    GraduationYearError.style.color = "green";
  }
}); //Graduation Year Functionality Completed....

//Add Another Education code Started...
let addEducationBtn = document.querySelector("#addEducation");
let educationContainer = document.querySelector("#educationContainer");

addEducationBtn.addEventListener("click", function () {
  let newEducationBox = document.createElement("div");
  newEducationBox.classList.add("education-box");

  newEducationBox.innerHTML = `
      <div class="field">
          <label>Degree</label>
          <input type="text" placeholder="Enter Degree">
      </div>
      <div class="field">
          <label>College / University</label>
          <input type="text" placeholder="Enter College / University">
      </div>
      <div class="field">
          <label>Graduation Year</label>
          <input type="number" placeholder="YYYY">
      </div>
      <div class="education-actions">
          <button type="button" class="cancel-btn">Cancel</button>
          <button type="button" class="save-btn">Save</button>
      </div>
  `;

  educationContainer.appendChild(newEducationBox);
});


//Cancel Button Code Started...
educationContainer.addEventListener("click",function(e){
  if(e.target.classList.contains("cancel-btn")){
    let box = e.target.closest(".education-box");
    box.remove();
  }
});//cancel button code end....

//Save Button Code Started....
educationContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("save-btn")) {
    let box = e.target.closest(".education-box");
    let inputs = box.querySelectorAll("input");
    let degreeVal = inputs[0].value.trim();
    let collegeVal = inputs[1].value.trim();
    let yearVal = inputs[2].value.trim();
    let currentYear = new Date().getFullYear();
    let yearNum = Number(yearVal);

    // Validation checks
    if (degreeVal === "" || degreeVal.length < 2) {
      alert("Please enter a valid Degree (min 2 characters).");
      return;
    }
    if (collegeVal === "" || collegeVal.length < 3) {
      alert("Please enter a valid College / University (min 3 characters).");
      return;
    }
    if (yearVal === "" || yearVal.length !== 4 || isNaN(yearNum) || yearNum > currentYear) {
      alert("Please enter a valid 4-digit graduation year (not in the future).");
      return;
    }

    // Create record display element
    let recordDiv = document.createElement("div");
    recordDiv.classList.add("education-record");
    recordDiv.innerHTML = `
        <div>
            <small>Degree</small>
            <p>${degreeVal}</p>
        </div>
        <div>
            <small>College / University</small>
            <p>${collegeVal}</p>
        </div>
        <div>
            <small>Graduation Year</small>
            <p>${yearVal}</p>
        </div>
        <div class="record-icons">
            <button type="button" class="edit-btn">✏️</button>
            <button type="button" class="delete-btn">🗑️</button>
        </div>
    `;

    // Insert record before the education container or after the box
    box.parentNode.insertBefore(recordDiv, box);
    // Hide input form
    box.style.display = "none";

    // Handle Delete & Edit on the created record
    recordDiv.addEventListener("click", function (ev) {
      if (ev.target.classList.contains("delete-btn")) {
        recordDiv.remove();
        box.remove();
      } else if (ev.target.classList.contains("edit-btn")) {
        box.style.display = "block";
        recordDiv.remove();
      }
    });
  }
});//Save Button Code end...


//Form Save Button Code Started....
formSubmit.addEventListener("submit", function (FormDetail) {
  let isformValid = true;

  // 1. Full Name Validation
  let fullNameCheck = fullName.value.trim();
  if (fullNameCheck === "") {
    fullNameError.textContent = "Full Name is required";
    fullNameError.style.color = "red";
    isformValid = false;
  } else if (fullNameCheck.length < 3) {
    fullNameError.textContent = "Name must be at least 3 characters long";
    fullNameError.style.color = "red";
    isformValid = false;
  }

  // 2. Profile Photo Validation
  if (profilePhotoInput.files.length === 0) {
    profilePhotoError.textContent = "Profile Photo is required";
    profilePhotoError.style.color = "red";
    isformValid = false;
  }

  // 3. Constituency Validation
  if (Constituencyinput.value.trim() === "") {
    constituencyError.textContent = "Constituency is required";
    constituencyError.style.color = "red";
    isformValid = false;
  }

  // 4. Political Party Validation
  if (Politicalparty.value === "") {
    PoliticalpartyError.textContent = "Please select a political party.";
    PoliticalpartyError.style.color = "red";
    isformValid = false;
  }

  // 5. Position Validation
  if (PositionSelected.value === "") {
    PositionError.textContent = "Please select a position.";
    PositionError.style.color = "red";
    isformValid = false;
  }

  // 6. Date of Birth Validation
  if (DateOfbirth.value === "") {
    DateOfbirthError.textContent = "Date of Birth is required";
    DateOfbirthError.style.color = "red";
    isformValid = false;
  }

  // 7. Gender Validation
  let selectGender = document.querySelector('input[name="gender"]:checked');
  if (!selectGender) {
    GenderError.textContent = "Please select your gender.";
    GenderError.style.color = "red";
    isformValid = false;
  }

  // 8. Vision & Mission Validation
  if (visionMission.value.trim() === "" || visionMission.value.length < 20) {
    visionMissionError.textContent = "Vision is required (min 20 characters).";
    visionMissionError.style.color = "red";
    isformValid = false;
  }

  // Final Decision
  if (!isformValid) {
    FormDetail.preventDefault();
    alert("Please fill all required fields correctly.");
  } else {
    alert("Form Submitted Successfully!");
  }
});//form submit code end...