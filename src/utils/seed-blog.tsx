import { projectId, publicAnonKey } from './supabase/info';

const blogPosts = [
  {
    title: 'The Future of Enterprise AI: Trends for 2025',
    excerpt: 'Exploring how generative AI and large language models are reshaping enterprise automation.',
    author: 'Dr. Amara Okoye',
    category: 'AI & ML',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY2lyY3VpdHxlbnwxfHx8fDE3NTk3NzM1OTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    content: 'Full article content here...',
  },
  {
    title: 'Building Resilient Multi-Cloud Architectures',
    excerpt: 'Best practices for designing fault-tolerant systems across AWS, Azure, and Google Cloud.',
    author: 'James Patterson',
    category: 'Cloud',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzU5NzY2NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    content: 'Full article content here...',
  },
  {
    title: 'How We Reduced Infrastructure Costs by 60%',
    excerpt: 'A deep dive into our intelligent cost optimization strategies and automated resource management.',
    author: 'Marcus Johnson',
    category: 'Case Study',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1556742521-9713bf272865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwYmFua2luZ3xlbnwxfHx8fDE3NTk3MzkwODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    content: 'Full article content here...',
  },
  {
    title: 'Scaling DevOps: Lessons from 500+ Deployments',
    excerpt: 'Key insights and patterns learned from managing large-scale deployment pipelines.',
    author: 'Priya Sharma',
    category: 'DevOps',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW51ZmFjdHVyaW5nJTIwcm9ib3RpY3MlMjBmYWN0b3J5fGVufDF8fHx8MTc1OTc3MzU5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    content: 'Full article content here...',
  },
];

export async function seedBlogPosts() {
  const results = [];

  for (const post of blogPosts) {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/blog`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(post),
        }
      );

      const result = await response.json();
      results.push({ success: response.ok, title: post.title, result });
    } catch (error) {
      results.push({ success: false, title: post.title, error: String(error) });
    }
  }

  return results;
}

// Call this function to seed the database
// You can call it from the browser console: seedBlogPosts().then(console.log)
