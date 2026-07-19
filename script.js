document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Contact Form Basic Validation (Right Sidebar)
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop page reload
            
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            // Check for empty fields
            if (name === "") {
                alert('Please enter your name.');
                return;
            }
            if (email === "") {
                alert('Please enter your email address.');
                return;
            }
            
            // Basic email layout validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            if (message === "") {
                alert('Please enter your message.');
                return;
            }
            
            // Success alert
            alert(`Thank you, ${name}! Your mock message has been validated and sent successfully.`);
            contactForm.reset();
        });
    }

    // 2. BMI Calculation Logic (Trivia Page)
    const calcBmiBtn = document.getElementById('calc-bmi-btn');
    
    if (calcBmiBtn) {
        calcBmiBtn.addEventListener('click', () => {
            const height = parseFloat(document.getElementById('height-input').value);
            const weight = parseFloat(document.getElementById('weight-input').value);
            const resultBox = document.getElementById('bmi-result');
            
            // Input Validation
            if (isNaN(height) || height <= 0) {
                alert('Please enter a valid positive height.');
                return;
            }
            if (isNaN(weight) || weight <= 0) {
                alert('Please enter a valid positive weight.');
                return;
            }
            
            // Calculation: BMI = weight (kg) / height^2 (m^2)
            const heightInMeters = height / 100;
            const bmi = weight / (heightInMeters * heightInMeters);
            const bmiScore = bmi.toFixed(1);
            
            let category = "";
            let color = "";
            
            // BMI Category Classifications
            if (bmi < 18.5) {
                category = "Underweight (痩せ型)";
                color = "#00bcd4"; // Teal
            } else if (bmi >= 18.5 && bmi < 25.0) {
                category = "Normal weight (標準)";
                color = "#4caf50"; // Green
            } else if (bmi >= 25.0 && bmi < 30.0) {
                category = "Overweight (前肥満)";
                color = "#ff9800"; // Orange
            } else {
                category = "Obese (肥満)";
                color = "#f44336"; // Red
            }
            
            // Render Result
            resultBox.style.borderLeftColor = color;
            resultBox.innerHTML = `Your BMI score is <strong style="color: ${color}">${bmiScore}</strong>.<br>Category classification: <strong>${category}</strong>.`;
        });
    }
});