# 🛠️ Tech Stack

- Next.js 14+ (App Router)
- Tailwind CSS
- Lucide React & Optimized Inline SVGs
- Next.js API Routes
- Local JSON Persistence (leads.json)

# 🚀 Live Demo

[Insert your deployment link here, e.g., Vercel or Netlify]

# ✨ Key Features & Enhancements

## 1. "Neo-Tech" Design Overhaul

- While the project functions as a clone, the UI has been upgraded to a Neo-Tech aesthetic.

- Palette: Deep Slate (#0e0e0e) backgrounds contrasted with vibrant Emerald (#10b981) and Indigo accents.

- Typography: Black Serif headings for an editorial, premium enterprise feel combined with high-readability Sans-Serif body text.

- Visual Depth: Integrated backdrop blurs, subtle gradients, and glassmorphism effects on modals and navigation.

## 2. Fully Responsive (Mobile-First)

- The application has been meticulously tuned to match the original Accredian website's mobile layout:

- Navigation: Hamburger menu with slide-out overlay.

- Components: Sections like Accredian Edge and CAT Framework dynamically transition from horizontal desktop timelines to vertical mobile stacks.

- Touch-Friendly: All "Enquire Now" and "Contact Us" buttons are sized and centered for mobile users.

## 3. API Integration & Lead Capture (Bonus ⭐)

- GET Request: The FAQ section dynamically fetches data from /api/faqs, demonstrating asynchronous data fetching with loading states.

- POST Request: The "Enquire Now" modal features a multi-field form that submits data to /api/contact.

- Data Persistence: Submissions are stored locally in a leads.json file in the project root, satisfying the "Store data via API" requirement.

- Feedback UI: Includes a custom success screen and loading spinners to provide instant user feedback.

# ⚙️ How to Run Locally

Clone the repository:

git clone https://github.com/chiragmodi3/accredian_clone.git
cd accredian-clone

## Install dependencies:

npm install

## Start the development server:

npm run dev

## Access the app:
Open http://localhost:3000 in your browser.

## View Collected Leads:
Navigate to http://localhost:3000/api/contact to view the stored form submissions via the GET method.

📂 Project Structure

src/
├── app/
│   ├── api/
│   │   ├── contact/route.js   
│   │   └── faqs/route.js      
│   ├── layout.js
│   └── page.js                
└── components/
    ├── Navbar.jsx             
    ├── Hero.jsx               
    ├── Modal.jsx              
    ├── FAQ.jsx                
    └── ...                    

# 📜 Assignment Compliance

This project fulfills:

- Accurate reproduction of the landing page sections.
- Responsive design for Mobile, Tablet, and Desktop.
- Proper utilization of React Hooks and State.
- Integration of API routes for data fetching.
- (Bonus) Lead capture form with backend data storage.