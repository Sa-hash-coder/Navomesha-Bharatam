
import { auth, db } from './firebase-config.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-auth.js";
import { 
    doc, 
    setDoc, 
    serverTimestamp 
} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-firestore.js";

const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');

const signupMessage = document.getElementById('signup-message');
const loginMessage = document.getElementById('login-message');

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission


    const fullName = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    if (password !== confirmPassword) {
        signupMessage.textContent = "Passwords do not match!";
        signupMessage.style.color = "red";
        return;
    }

    try {
   
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
 
        await setDoc(doc(db, "users", user.uid), {
            fullName: fullName,
            email: email,
            createdAt: serverTimestamp()
        });

        signupMessage.textContent = "Account created successfully! You can now log in.";
        signupMessage.style.color = "lightgreen";
        signupForm.reset(); // Clear the form fields

    } catch (error) {
        console.error("Signup Error:", error.message);
        signupMessage.textContent = error.message;
        signupMessage.style.color = "red";
    }
});


loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        
        window.location.href = "dashboard.html"; 

    } catch (error) {
        console.error("Login Error:", error.message);
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
            loginMessage.textContent = "Invalid email or password.";
        } else {
            loginMessage.textContent = error.message;
        }
        loginMessage.style.color = "red";
    }
});