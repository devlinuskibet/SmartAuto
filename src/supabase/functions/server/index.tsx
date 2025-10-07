import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-dfa5b937/health", (c) => {
  return c.json({ status: "ok" });
});

// Contact form submission
app.post("/make-server-dfa5b937/contact", async (c) => {
  try {
    const body = await c.req.json();
    const { firstName, lastName, email, company, solution, message } = body;

    if (!firstName || !lastName || !email || !company) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const timestamp = Date.now();
    const key = `contact:${timestamp}:${email}`;
    
    const contactData = {
      firstName,
      lastName,
      email,
      company,
      solution: solution || 'Not specified',
      message: message || '',
      timestamp,
      submittedAt: new Date(timestamp).toISOString(),
    };

    await kv.set(key, contactData);
    
    console.log(`Contact form submitted successfully: ${email}`);
    return c.json({ 
      success: true, 
      message: "Thank you for your interest! Our team will contact you soon." 
    });
  } catch (error) {
    console.log(`Error processing contact form submission: ${error}`);
    return c.json({ error: "Failed to submit contact form" }, 500);
  }
});

// Career application submission
app.post("/make-server-dfa5b937/apply", async (c) => {
  try {
    const body = await c.req.json();
    const { firstName, lastName, email, phone, position, portfolio, coverLetter } = body;

    if (!firstName || !lastName || !email || !position) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const timestamp = Date.now();
    const key = `application:${timestamp}:${email}`;
    
    const applicationData = {
      firstName,
      lastName,
      email,
      phone: phone || '',
      position,
      portfolio: portfolio || '',
      coverLetter: coverLetter || '',
      timestamp,
      appliedAt: new Date(timestamp).toISOString(),
      status: 'pending',
    };

    await kv.set(key, applicationData);
    
    console.log(`Job application submitted successfully: ${email} for ${position}`);
    return c.json({ 
      success: true, 
      message: "Application submitted successfully! We'll review it and get back to you soon." 
    });
  } catch (error) {
    console.log(`Error processing job application: ${error}`);
    return c.json({ error: "Failed to submit application" }, 500);
  }
});

// Newsletter subscription
app.post("/make-server-dfa5b937/newsletter", async (c) => {
  try {
    const body = await c.req.json();
    const { email } = body;

    if (!email) {
      return c.json({ error: "Email is required" }, 400);
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return c.json({ error: "Invalid email address" }, 400);
    }

    const key = `newsletter:${email}`;
    
    // Check if already subscribed
    const existing = await kv.get(key);
    if (existing) {
      return c.json({ 
        success: true, 
        message: "You're already subscribed to our newsletter!" 
      });
    }
    
    const subscriptionData = {
      email,
      subscribedAt: new Date().toISOString(),
      active: true,
    };

    await kv.set(key, subscriptionData);
    
    console.log(`Newsletter subscription: ${email}`);
    return c.json({ 
      success: true, 
      message: "Successfully subscribed to our newsletter!" 
    });
  } catch (error) {
    console.log(`Error processing newsletter subscription: ${error}`);
    return c.json({ error: "Failed to subscribe" }, 500);
  }
});

// Get blog posts
app.get("/make-server-dfa5b937/blog", async (c) => {
  try {
    const posts = await kv.getByPrefix("blog:");
    
    // Sort by timestamp (newest first)
    const sortedPosts = posts.sort((a, b) => {
      const timeA = a.value?.timestamp || 0;
      const timeB = b.value?.timestamp || 0;
      return timeB - timeA;
    });

    // Return just the values
    const blogPosts = sortedPosts.map(p => p.value);
    
    console.log(`Retrieved ${blogPosts.length} blog posts`);
    return c.json({ posts: blogPosts });
  } catch (error) {
    console.log(`Error retrieving blog posts: ${error}`);
    return c.json({ error: "Failed to retrieve blog posts" }, 500);
  }
});

// Create blog post (admin function)
app.post("/make-server-dfa5b937/blog", async (c) => {
  try {
    const body = await c.req.json();
    const { title, excerpt, author, category, readTime, image, content } = body;

    if (!title || !excerpt || !author || !category) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    const timestamp = Date.now();
    const id = `${timestamp}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const key = `blog:${timestamp}:${id}`;
    
    const blogPost = {
      id,
      title,
      excerpt,
      author,
      category,
      readTime: readTime || '5 min read',
      image: image || '',
      content: content || '',
      timestamp,
      date: new Date(timestamp).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      createdAt: new Date(timestamp).toISOString(),
    };

    await kv.set(key, blogPost);
    
    console.log(`Blog post created: ${title}`);
    return c.json({ 
      success: true, 
      message: "Blog post created successfully",
      post: blogPost 
    });
  } catch (error) {
    console.log(`Error creating blog post: ${error}`);
    return c.json({ error: "Failed to create blog post" }, 500);
  }
});

// Get all contact submissions (admin function)
app.get("/make-server-dfa5b937/admin/contacts", async (c) => {
  try {
    const contacts = await kv.getByPrefix("contact:");
    const sortedContacts = contacts.sort((a, b) => {
      const timeA = a.value?.timestamp || 0;
      const timeB = b.value?.timestamp || 0;
      return timeB - timeA;
    });

    console.log(`Retrieved ${sortedContacts.length} contact submissions`);
    return c.json({ contacts: sortedContacts.map(c => c.value) });
  } catch (error) {
    console.log(`Error retrieving contact submissions: ${error}`);
    return c.json({ error: "Failed to retrieve contacts" }, 500);
  }
});

// Get all job applications (admin function)
app.get("/make-server-dfa5b937/admin/applications", async (c) => {
  try {
    const applications = await kv.getByPrefix("application:");
    const sortedApplications = applications.sort((a, b) => {
      const timeA = a.value?.timestamp || 0;
      const timeB = b.value?.timestamp || 0;
      return timeB - timeA;
    });

    console.log(`Retrieved ${sortedApplications.length} job applications`);
    return c.json({ applications: sortedApplications.map(a => a.value) });
  } catch (error) {
    console.log(`Error retrieving job applications: ${error}`);
    return c.json({ error: "Failed to retrieve applications" }, 500);
  }
});

// Get all newsletter subscribers (admin function)
app.get("/make-server-dfa5b937/admin/subscribers", async (c) => {
  try {
    const subscribers = await kv.getByPrefix("newsletter:");
    const activeSubscribers = subscribers
      .filter(s => s.value?.active)
      .sort((a, b) => {
        const dateA = new Date(a.value?.subscribedAt || 0).getTime();
        const dateB = new Date(b.value?.subscribedAt || 0).getTime();
        return dateB - dateA;
      });

    console.log(`Retrieved ${activeSubscribers.length} newsletter subscribers`);
    return c.json({ subscribers: activeSubscribers.map(s => s.value) });
  } catch (error) {
    console.log(`Error retrieving newsletter subscribers: ${error}`);
    return c.json({ error: "Failed to retrieve subscribers" }, 500);
  }
});

Deno.serve(app.fetch);