# Fastest International Logistics

A professional delivery tracking website for FASTESTINTERNATIONALLOGISTICS with responsive design and real-time package tracking.

## Features

- Professional homepage with company branding
- Package tracking system (enter tracking code to monitor shipments)
- Mobile-friendly responsive design
- Services showcase
- Contact information
- Integration ready for live chat systems (Smartupp, Tawk.to, etc.)

## Files Structure

- `index.html` - Main landing page with navigation and tracking form
- `style.css` - Responsive styling for all pages
- `script.js` - JavaScript functionality for tracking
- `track.html` - Dedicated tracking page
- `data.json` - Sample tracking data (can be updated with real data)

## Setup Instructions

1. Clone or download this repository
2. Open `index.html` in your browser to view the website
3. To add live chat functionality, insert your chat provider's code where indicated in the HTML files
4. Update `data.json` with real tracking information as needed

## Mobile Access Options

### Local Network Access
1. Make sure your phone and computer are on the same WiFi network
2. Start the local server with `python server.py`
3. Find your computer's IP address (using `ipconfig` on Windows)
4. On your phone, go to `http://[YOUR_IP_ADDRESS]:8080`

### Online Deployment
For access from any device:
- Deploy to GitHub Pages: Upload files to a GitHub repo and enable GitHub Pages
- Deploy to Netlify: Go to netlify.com/drop and drag-and-drop the folder

## Customization

- Update contact information in both `index.html` and `track.html`
- Modify colors and styling in `style.css`
- Add more services to the services section
- Expand tracking data in `data.json`

## Responsive Design

The website is designed to work on both desktop and mobile devices. On screens smaller than 600px, the header becomes a stacked layout for better mobile viewing.

## Tracking System

The tracking system works by:
1. User enters a tracking code
2. The system checks against entries in `data.json`
3. If found, displays detailed tracking information
4. If not found, shows appropriate message