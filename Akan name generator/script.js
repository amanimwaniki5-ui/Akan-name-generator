// The steps to follow when generating the code.
// [Start]
//    ↓
// [User enters birth date]
//    ↓
// [Validate date] → [Invalid? → Show error → Back to input]
//    ↓
// [Extract day, month, year]
//    ↓
// [Calculate day of week]
//    ↓
// [User selects gender]
//    ↓
// [Lookup Akan name from table]
//    ↓
// [Display Akan name]
//    ↓
// [End]


// }
function generateAkanName() {
    // Get values from inputs
    let birthDateInput = document.getElementById("date-of-birth").value;
    let genderInput = document.getElementById("gender").value;

    // Check if birthdate is empty
    if (!birthDateInput) {
        alert("Please enter your birth date.");
        return;
    }
	
    // Convert to Date object
    let birthDate = new Date(birthDateInput);

    // Extract day and month
    let day = birthDate.getDate();     // 1–31
    let month = birthDate.getMonth() + 1; // 0–11, so add 1 → 1–12

    // Validate day and month
    if (day < 1 || day > 31) {
        alert("Day must be between 1 and 31.");
        return;
    }
    if (month < 1 || month > 12) {
        alert("Month must be between 1 and 12.");
        return;
    }

    // Validate gender
    if (!genderInput) {
        alert("Please select your gender.");
        return;
    }

    // If all validations pass → continue with Akan name logic
    let dayOfWeek = birthDate.getDay(); // 0–6

    let akanNames = {
        male: ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"],
        female: ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"]
    };

    let akanName = akanNames[genderInput][dayOfWeek];

    document.getElementById("akan-name").innerText =
        "Your Akan name is: " + akanName;
}
