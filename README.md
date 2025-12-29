Here’s a detailed **README.md** for your `my-porto` project based on the latest code and features you’ve implemented. I’ve organized it professionally, highlighting all pages, features, technologies, and instructions.

---

# My Portfolio Website (`my-porto`)

## Table of Contents

* [Overview](#overview)
* [Features](#features)
* [Pages](#pages)
* [Technologies Used](#technologies-used)
* [Project Structure](#project-structure)
* [Setup & Usage](#setup--usage)
* [Customization](#customization)
* [Responsive Design](#responsive-design)
* [License](#license)

---

## Overview

`my-porto` is a **personal portfolio website** built with **HTML, CSS, Bootstrap, and JavaScript**. It is designed to showcase personal projects, certificates, skills, and provide a contact form for visitors to send messages. The website is **fully responsive**, features a **dark/light theme toggle**, and is ready to be **converted to React** for future enhancements.

---

## Features

* **Home Page:** Introduces you with a circular profile image, greeting, and quick links to portfolio and contact sections.
* **About Page:** Details personal information and showcases your skills (image removed for simplicity in the latest version).
* **Portfolio Page:** Displays certificates/projects in a card layout with a downloadable PDF CV.
* **Contact Page:** Visitors can send messages through a contact form (demo alert currently).
* **Dark/Light Mode Toggle:** Switch the website theme between white and black backgrounds without losing content visibility.
* **Sticky Navbar:** Always visible at the top when scrolling.
* **Smooth Scrolling:** Navigation links scroll smoothly to sections.
* **Responsive Design:** Works seamlessly on desktops, tablets, and mobile devices.

---

## Pages

### 1. **Home**

* Circular profile photo on the left.
* Greeting text and CTA buttons on the right.
* Buttons link to Portfolio and Contact sections.

### 2. **About**

* Centralized content describing personal experience and skills.
* Skills are displayed as Bootstrap badges.

### 3. **Portfolio**

* Grid layout of certificates/projects using Bootstrap cards.
* Downloadable PDF CV button.

### 4. **Contact**

* Simple contact form with fields: Name, Email, Message.
* Form currently shows a demo alert on submission.

---

## Technologies Used

* **HTML5** – Structure of the website
* **CSS3** – Styling and responsive layouts
* **Bootstrap 5** – Grid system, components, responsive utilities
* **JavaScript** – Dark/Light theme toggle, smooth scrolling, contact form behavior
* **LocalStorage** – Store user theme preference

---

## Project Structure

```
my-porto/
│
├─ assets/
│  ├─ images/
│  │   ├─ avatar.jpg          # Profile image
│  │   ├─ logo.png            # Site logo
│  │   ├─ cert1.jpg           # Portfolio certificates
│  │   ├─ cert2.jpg
│  │   └─ cert3.jpg
│  └─ cv/
│      └─ my-cv.pdf           # Downloadable CV
│
├─ index.html                 # Main page with Home, About, Portfolio, Contact
├─ style.css                  # Custom styling
├─ script.js                  # JS for theme toggle, smooth scrolling, form
└─ README.md                  # Project documentation
```

---

## Setup & Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/eyob-030/my-porto.git
   ```
2. Open `index.html` in your browser.
3. Use the **theme toggle** button in the navbar to switch between **white and black modes**.
4. Scroll through the sections using the navbar links.
5. Download your CV via the Portfolio section.
6. Contact form submissions currently show a demo alert.

---

## Customization

* Replace `assets/images/avatar.jpg` with your personal profile photo.
* Update `assets/images/cert*.jpg` with your certificates or project screenshots.
* Replace `assets/cv/my-cv.pdf` with your actual CV.
* Update skills in the About section badges.
* Adjust text content to reflect your personal information.

---

## Responsive Design

* Fully optimized for **desktop, tablet, and mobile**.
* Uses Bootstrap’s **grid system** and **responsive utilities**.
* Navbar collapses into a toggle menu on smaller screens.

---

## License

This project is **open-source** and available under the **MIT License**.

---

 