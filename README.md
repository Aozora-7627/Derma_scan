# Derma Scan — Skin Cancer Awareness & Self-Assessment Platform

Derma Scan is a responsive, cloud-backed web application designed to promote skin cancer awareness, educate users on the **ABCDE** melanoma warning signs, and provide a structured self-assessment tool with persistent personal health tracking.
link[ https://derma-scan12.netlify.app ]

> **Medical Disclaimer:** Derma Scan provides educational resources and self-assessment logging only. It is **not** a medical diagnostic tool and does not replace professional evaluation by a qualified dermatologist or healthcare provider.
![alt DermaScan website](Overview.png)
---

## Key Features

* **Educational Awareness & ABCDE Guide:** Clear breakdown of **A**symmetry, **B**order, **C**olor, **D**iameter, and **E**volving warning signs alongside daily UV protection guidance.
* **Guided Self-Assessment Tool:** Interactive questionnaire capturing spot location, duration, spot type, skin sensitivity, ABCDE signs, physical symptoms, risk factors, and custom notes.
* **Instant Next-Step Guidance & Printable Summary:** Automatically generates a tailored clinical summary and next-step recommendation (Routine Monitoring, Checkup Recommended, or Prompt Dermatologist Visit) ready to share during doctor appointments.
* **User Authentication & Cloud History:** Secure email/password sign-up, sign-in, and password reset powered by **Supabase Auth**, paired with personal saved assessment history protected by PostgreSQL **Row Level Security (RLS)**.
* **Responsive Mobile-First UI:** Built with **Bootstrap 5.3**, custom CSS styling, Font Awesome icons, and collapsible mobile navigation.

---

## Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+), Bootstrap 5.3.3, Font Awesome 4.7
* **Backend & Database:** Supabase (PostgreSQL, Supabase Auth, Row Level Security)
* **Local Development:** XAMPP / Local HTTP Server
* **Deployment:** GitHub + Netlify (Static Hosting)

---

## Project Structure

```text
dermascan/
├── index.html             # Landing page (Hero, About, ABCDE Cards, Benefits, FAQ)
├── insights.html          # Detailed ABCDE guide & skin health insights
├── assessment.html        # Interactive self-check form, summary card & saved history
├── signup.html            # User registration page (Supabase Auth)
├── signin.html            # User login & password reset modal (Supabase Auth)
├── contactUs.html         # Contact information & inquiry page
├── supabase-config.js     # Centralized Supabase client initialization
└── assets / images        # Hero background and educational photography