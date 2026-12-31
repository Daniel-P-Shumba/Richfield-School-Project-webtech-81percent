// script.js - Richfield Connect Interactive Features

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Welcome message on signup page
    if (window.location.pathname.includes('signup.html')) {
        const welcomeDiv = document.getElementById('welcomeMessage');
        if (welcomeDiv) {
            welcomeDiv.textContent = '🎓 Welcome to Richfield Connect. Please complete your profile.';
        }
    }
    
    // Form validation for signup page
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            let isValid = true;
            
            // Email validation
            const email = document.getElementById('email');
            if (email) {
                const emailValue = email.value.trim();
                if (!emailValue.includes('@') || !emailValue.includes('.')) {
                    alert('❌ Invalid Email Address: Email must contain "@" and "." symbols.\nExample: student@richfield.ac.za');
                    isValid = false;
                    email.focus();
                    return;
                }
            }
            
            // Student Number validation
            const studentNumber = document.getElementById('studentNumber');
            if (studentNumber) {
                const studentValue = studentNumber.value.trim();
                const isNumeric = /^\d+$/.test(studentValue);
                
                if (!isNumeric) {
                    alert('❌ Invalid Student Number: Must contain only numeric digits.\nExample: 202412345');
                    isValid = false;
                    studentNumber.focus();
                    return;
                }
                
                if (studentValue.length < 6) {
                    alert('❌ Invalid Student Number: Must contain at least 6 digits.\nYour entry has ' + studentValue.length + ' digit(s).');
                    isValid = false;
                    studentNumber.focus();
                    return;
                }
            }
            
            // Password confirmation validation (additional UX)
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');
            if (password && confirmPassword && password.value !== confirmPassword.value) {
                alert('❌ Passwords do not match. Please re-enter.');
                isValid = false;
                confirmPassword.focus();
                return;
            }
            
            // Terms checkbox validation
            const termsCheckbox = document.getElementById('termsCheckbox');
            if (termsCheckbox && !termsCheckbox.checked) {
                alert('❌ Please accept the Terms and Conditions to complete registration.');
                isValid = false;
                return;
            }
            
            if (isValid) {
                alert('✅ Registration successful! Welcome to Richfield Connect!\n(Note: This is a static demo - no actual account was created.)');
                
            }
        });
    }
    
    
    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => {
        stat.addEventListener('click', function() {
            console.log('Engagement tracked:', this.textContent);
           
        });
    });
    
    // Interactive tag hover on profile page
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = '0.2s';
        });
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
   
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinkElements = document.querySelectorAll('.nav-links a');
    navLinkElements.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else if (currentPage === '' && linkPage === 'index.html') {
            link.classList.add('active');
        }
    });
});