# SmartAuto-Ops Backend Features

This document describes all the backend features integrated into the SmartAuto-Ops website.

## Overview

The website is now fully connected to Supabase with the following backend capabilities:

- **Contact Form Submissions** - Stores demo requests and inquiries
- **Job Applications** - Manages career applications with detailed information
- **Newsletter Subscriptions** - Collects and manages email subscribers
- **Blog Management** - Dynamic blog posts stored in the database
- **Admin Dashboard** - View and manage all submissions

## Features

### 1. Contact Form (Contact Section)

**Location:** Bottom of the homepage, "Contact Us" section

**What it does:**
- Captures demo requests and general inquiries
- Stores: first name, last name, email, company, solution interest, and message
- Shows success/error toast notifications
- Automatically clears form after successful submission

**Data stored in database:**
- Key format: `contact:{timestamp}:{email}`
- Includes submission timestamp in ISO format

### 2. Job Applications (Careers Section)

**Location:** Careers section - "Apply Now" buttons

**What it does:**
- Opens a modal dialog when clicking "Apply Now" on any job listing
- Captures: first name, last name, email, phone, portfolio URL, cover letter
- Associates application with specific position
- Status automatically set to "pending"

**Data stored in database:**
- Key format: `application:{timestamp}:{email}`
- Includes application timestamp and position details

### 3. Newsletter Subscriptions (Footer)

**Location:** Footer section

**What it does:**
- Email-only subscription form
- Validates email format
- Prevents duplicate subscriptions
- Shows friendly message if already subscribed

**Data stored in database:**
- Key format: `newsletter:{email}`
- Includes subscription timestamp and active status

### 4. Blog Posts

**Location:** Blog section

**What it does:**
- Dynamically loads blog posts from the database
- Falls back to default posts if database is empty
- Shows loading spinner while fetching data
- Automatically sorted by newest first

**How to add blog posts:**
1. Click "Seed Blog Posts" button (bottom right corner)
2. Or use the server API endpoint (see API section below)

**Data stored in database:**
- Key format: `blog:{timestamp}:{id}`
- Includes: title, excerpt, author, category, image, content, read time

### 5. Admin Dashboard

**Location:** Click "Admin Dashboard" button (bottom right corner)

**What it does:**
- Displays all contact submissions
- Shows all job applications with status
- Lists all newsletter subscribers
- Real-time statistics (counts)
- Refresh button to reload data
- Organized in tabs for easy navigation

**Sections:**
- **Contacts** - All demo requests and inquiries
- **Applications** - All job applications with detailed info
- **Subscribers** - All newsletter email addresses

## Quick Start Guide

### Initial Setup

1. **Seed Blog Posts** (First Time Only)
   - Click the "Seed Blog Posts" button in the bottom right corner
   - This will populate the blog section with 4 sample posts
   - You only need to do this once

2. **Test the Forms**
   - Scroll to the contact form and submit a test inquiry
   - Try applying to a job in the careers section
   - Subscribe to the newsletter in the footer

3. **View Submissions**
   - Click "Admin Dashboard" button in the bottom right
   - See all your test submissions organized by type
   - Data refreshes automatically when opening the dashboard

## API Endpoints

All endpoints are prefixed with `/make-server-dfa5b937`

### Contact Form
- **POST** `/contact`
- Body: `{ firstName, lastName, email, company, solution, message }`
- Returns: `{ success, message }`

### Job Applications
- **POST** `/apply`
- Body: `{ firstName, lastName, email, phone, position, portfolio, coverLetter }`
- Returns: `{ success, message }`

### Newsletter
- **POST** `/newsletter`
- Body: `{ email }`
- Returns: `{ success, message }`

### Blog Posts
- **GET** `/blog` - Get all blog posts
- **POST** `/blog` - Create new blog post
  - Body: `{ title, excerpt, author, category, readTime, image, content }`

### Admin Endpoints
- **GET** `/admin/contacts` - Get all contact submissions
- **GET** `/admin/applications` - Get all job applications
- **GET** `/admin/subscribers` - Get all newsletter subscribers

## Data Storage

All data is stored in the Supabase key-value store with the following structure:

```
contact:{timestamp}:{email} → Contact submission object
application:{timestamp}:{email} → Job application object
newsletter:{email} → Newsletter subscription object
blog:{timestamp}:{id} → Blog post object
```

### Key Naming Strategy

- **Contacts & Applications**: Uses timestamp + email for uniqueness and time-based querying
- **Newsletter**: Uses email only to prevent duplicates
- **Blog**: Uses timestamp + slug for chronological ordering

## Security Notes

⚠️ **Important:** This implementation is designed for prototyping and demos, not for collecting PII or securing sensitive data in production environments.

For production use, you should:
- Implement proper authentication
- Add authorization checks to admin endpoints
- Sanitize and validate all input data
- Use environment variables for sensitive data
- Implement rate limiting
- Add HTTPS encryption
- Follow GDPR/privacy regulations

## Troubleshooting

### Forms not submitting
- Check browser console for error messages
- Ensure Supabase connection is active
- Verify network tab shows successful API calls

### Blog posts not appearing
- Click "Seed Blog Posts" button to populate initial data
- Check browser console for fetch errors
- Try refreshing the page

### Admin dashboard shows empty data
- Make sure you've submitted test data first
- Click the refresh button in the dashboard
- Check browser console for API errors

## Future Enhancements

Potential features to add:
- Email notifications for new submissions
- Export data to CSV
- Search and filter in admin dashboard
- Pagination for large datasets
- User authentication for admin access
- Application status updates
- Email automation for newsletters
- Rich text editor for blog posts
- File upload for resumes/portfolios

---

**Need Help?** Check the browser console for detailed error messages and API responses.
