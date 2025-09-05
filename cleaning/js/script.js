/*navbar*/
function toggleNavbar() {
            var x = document.getElementById("navLinks");
            if (x.className === "nav-links") {
                x.className += " responsive";
            } else {
                x.className = "nav-links";
            }
        }

/*contact form*/
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const popup = document.getElementById('popup');
    const closePopupButton = document.getElementById('close-popup');

    if (contactForm && popup && closePopupButton) {
        contactForm.addEventListener('submit', (event) => {
            // Prevent the form from submitting normally
            event.preventDefault(); 
            
            // Show the popup message
            popup.style.display = 'flex';
        });

        closePopupButton.addEventListener('click', () => {
            // Hide the popup and reset the form
            popup.style.display = 'none';
            contactForm.reset();
        });
    }
});
/*bookservice*/
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const popup = document.getElementById('popup-box');
    const closeButton = document.querySelector('.close-button');

    // Handle form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the form from submitting normally
        
        // You can add form validation here before showing the popup
        
        // Show the popup box
        popup.classList.add('show');
        
        // Optionally, reset the form after a successful submission
        form.reset();
    });

    // Close the popup when the close button is clicked
    closeButton.addEventListener('click', () => {
        popup.classList.remove('show');
    });

    // Close the popup when clicking outside the box
    window.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.classList.remove('show');
        }
    });
});   

/*searchbox*/
document.addEventListener('DOMContentLoaded', function() {
    const openSearchPopupBtn = document.getElementById('openSearchPopup');
    const closeSearchPopupBtn = document.getElementById('closeSearchPopup');
    const searchPopup = document.getElementById('searchPopup');

    openSearchPopupBtn.addEventListener('click', function() {
        searchPopup.style.display = 'flex'; // Show the popup
    });

    closeSearchPopupBtn.addEventListener('click', function() {
        searchPopup.style.display = 'none'; // Hide the popup
    });

    // Close popup if clicking outside the content
    searchPopup.addEventListener('click', function(event) {
        if (event.target === searchPopup) {
            searchPopup.style.display = 'none';
        }
    });
});

/*singup*/
document.addEventListener('DOMContentLoaded', () => {
    const openPopupBtn = document.getElementById('open-popup-btn');
    const popupOverlay = document.getElementById('popup-overlay');
    const closeBtn = document.querySelector('.close-btn');
    const signInForm = document.getElementById('sign-in-form');
    const formContainer = document.getElementById('sign-in-form-container');
    const successMessage = document.getElementById('success-message');

    // Function to show the popup
    function openPopup() {
        popupOverlay.style.display = 'flex';
        // Reset form state in case it was previously submitted
        formContainer.classList.remove('hidden');
        successMessage.classList.add('hidden');
        signInForm.reset();
    }

    // Function to close the popup
    function closePopup() {
        popupOverlay.style.display = 'none';
    }

    // Event listener to open the popup when the button is clicked
    openPopupBtn.addEventListener('click', openPopup);

    // Event listener to close the popup when the 'x' button is clicked
    closeBtn.addEventListener('click', closePopup);

    // Event listener to close the popup when clicking outside the box
    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            closePopup();
        }
    });

    // Handle form submission
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the default form submission behavior

        // Display the success message and hide the form
        formContainer.classList.add('hidden');
        successMessage.classList.remove('hidden');
    });
});