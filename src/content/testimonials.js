// Plan §8. Wording is pending each client's approval. [CONFIRM with clients]
export const testimonials = [
  {
    id: "ella-damogo",
    name: "Ella Damogo",
    role: "Founder",
    company: "Domo Domo Delivery",
    project: "Automated delivery tracking system",
    quote:
      "The tracking system solved problems I didn't even realise existed in our process. I loved our brainstorming sessions. He listened, never talked down any of my ideas even though I'm not very technical, and he delivered.",
    // Shorter version used on the Projects page
    short:
      "It solved problems I didn't even realise existed in our process. He listened, never talked down any of my ideas, and he delivered.",
  },
  {
    id: "jade-crane",
    name: "Jade Crane",
    role: null,
    company: "Buzz",
    project: "Social marketing app",
    quote:
      "What stood out was the response rate. He doesn't just do the work, he recommends better ideas and new directions for the app. It's like getting an extra pair of creative eyes, and I'm grateful for that.",
    short:
      "He doesn't just do the work, he recommends better ideas and new directions. It's like getting an extra pair of creative eyes.",
  },
  {
    id: "julianna-adedayo-temiloluwa",
    name: "Julianna Adedayo Temiloluwa",
    role: "Founder",
    company: "House of Rhema Clothing",
    project: "Automated social media marketing",
    quote: "Easy to work with from start to finish.",
    short: "Easy to work with from start to finish.",
  },
];

export const getTestimonial = (id) => testimonials.find((t) => t.id === id) || null;
