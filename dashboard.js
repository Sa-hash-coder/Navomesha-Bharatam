import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";


const logoutButton = document.getElementById('logout-button');
const registrationForm = document.getElementById('registration-form');
const messageElement = document.getElementById('message');
const captchaText = document.getElementById('captcha');
const captchaInput = document.getElementById('captcha-input');
const refreshCaptchaButton = document.getElementById('refresh-captcha');
const emailInput = document.getElementById('email');


let currentCaptcha = "";

function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let captcha = "";
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    currentCaptcha = captcha;
    captchaText.textContent = currentCaptcha;
}

window.onload = generateCaptcha;
refreshCaptchaButton.addEventListener('click', generateCaptcha);



onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("Authenticated user:", user.uid);
        emailInput.value = user.email;

    } else {
        
        console.log("No user logged in, redirecting...");
        window.location.href = "index.html"; 
    }
});



registrationForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    messageElement.textContent = "";


    if (captchaInput.value !== currentCaptcha) {
        messageElement.textContent = "CAPTCHA does not match. Please try again.";
        messageElement.style.color = "red";
        generateCaptcha(); 
        captchaInput.value = ""; 
        return;
    }


    const user = auth.currentUser;
    if (!user) {
        messageElement.textContent = "Error: No authenticated user found. Please re-login.";
        messageElement.style.color = "red";
        return;
    }

    const alumniData = {
        fullName: document.getElementById('fullName').value,
        dob: document.getElementById('dob').value,
        contactNumber: document.getElementById('contactNumber').value,
        email: user.email, 
        collegeEmail: document.getElementById('collegeEmail').value,
        whatsappNumber: document.getElementById('whatsappNumber').value,
        college: document.getElementById('college').value,
    };

    try {
 
        const userProfileRef = doc(db, "profiles", user.uid);
        await setDoc(userProfileRef, alumniData);

        messageElement.textContent = "Registration successful! Your details have been saved.";
        messageElement.style.color = "lightgreen";
        registrationForm.reset(); 
        emailInput.value = user.email; 
        generateCaptcha(); 

    } catch (error) {
        console.error("Error saving profile:", error);
        messageElement.textContent = "Failed to save details. Please try again.";
        messageElement.style.color = "red";
    }
});



logoutButton.addEventListener('click', async () => {
    try {
        await signOut(auth);
        console.log("User signed out successfully.");
    } catch (error) {
        console.error("Error signing out:", error);
    }
});