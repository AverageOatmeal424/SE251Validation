//////////
//Variable initialization
//////////

//Get text boxes and spans
txtFName = document.getElementById("first-name");
spaFNError = document.getElementById("fn-error");

txtLName = document.getElementById("last-name");
spaLNError = document.getElementById("ln-error");

txtEmail = document.getElementById("email");
spaEmError = document.getElementById("email-error");

txtEConf = document.getElementById("email-confirm");
spaECError = document.getElementById("email-confirm-error");

txtPhone = document.getElementById("phone");
spaPhError = document.getElementById("fn-error");

//////////
//Functions
//////////

//Function for checking boxes aren't empty
function isFilled(textBox, errorSpan)
{
    console.log("Checking to make sure it's not empty!")
    if (textBox.value == "")
    {
        errorSpan.innerHTML = "*"
    }
    else
    {
        errorSpan.innerHTML = "!" // /!\ Change to empty string once confirmed to be working /!\
    }
}

function checkPattern(textBox, errorSpan)
{
    console.log("Checking to make sure it's correct!")
    if (textBox.pattern == False)
    {
        errorSpan.innerHTML = "ERROR: Check this field."
    }
}

//////////
//Event listeners
//////////

//Event listeners for verification
txtFName.addEventListener("i", e=>{
    //Make sure it's not empty
    //isFilled(txtFName, spaFNError);
    checkPattern(txtFName, spaFNError);
});

//Submission is clicked
document.getElementById("btnSubmit").addEventListener("click", e=>{
    //Ensure no inputs are empty
    isFilled(txtLName, spaLNError);
    isFilled(txtEmail, spaEmError);
    isFilled(txtEConf, spaECError);
    isFilled(txtPhone, spaPhError);
});