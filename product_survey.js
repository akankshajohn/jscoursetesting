// This function contains the logic to run *after* the button is clicked.
function submitFeedback() {
    console.log("In function.....");
    
    // Get values from the form inputs
    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const designation = document.getElementById('designation').value;
    const productType = document.getElementById('productType').value;
    const feedback = document.getElementById('feedbackText').value;

    // The alert should only happen AFTER the submission is successful
    alert('Thank you for your valuable feedback');

    // Update the display area with the collected information
    document.getElementById('userName').innerHTML = username;
    document.getElementById('userAge').innerHTML = age;
    document.getElementById('userEmail').innerHTML = email;
    document.getElementById('userJob').innerHTML = job;
    document.getElementById('userDesignation').innerHTML = designation;
    document.getElementById('userProductChoice').innerHTML = productType;
    document.getElementById('userFeedback').innerHTML = feedback;
    
    // Make the user info block visible
    document.getElementById('userInfo').style.display = 'block';
}

// --- Event Listener Setup (runs once when the script loads) ---

// 1. Get the button element
const submitButton = document.getElementById('submitBtn');

// 2. Set the click handler OUTSIDE the function so it's ready when the page loads
// We pass the function *reference* (submitFeedback) so it is executed *on click*
submitButton.onclick = submitFeedback;

// 3. Add the keydown listener to the document OUTSIDE the function (runs once)
document.addEventListener('keydown', function(event) {
    // Check if the pressed key is 'Enter'
    if (event.key === 'Enter') {
        // Prevent the default action (like submitting an old form)
        event.preventDefault(); 
        submitFeedback();
    }
});