import { useEffect } from 'react';

const SEO = ({ 
  title = "Sulistio - Frontend Developer Portfolio | React, JavaScript Expert", 
  description = "Sulistio - Frontend Developer specializing in React, JavaScript, and modern web technologies. Explore my projects, skills, and contact information.",
  keywords = "Sulistio, frontend developer, web developer, React developer, JavaScript, portfolio, web development, UI development",
  url = "https://sulis-portfolio.vercel.app/",
  image = "https://sulis-portfolio.vercel.app/og-image.jpg",
  type = "website",
  author = "Sulistio"
}) => {
  useEffect(() => {
    // Update title
    document.title = title;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      metaDescription.content = description;
      document.head.appendChild(metaDescription);
    }

    // Update or create meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      metaKeywords.content = keywords;
      document.head.appendChild(metaKeywords);
    }

    // Update or create meta author
    let metaAuthor = document.querySelector('meta[name="author"]');
    if (metaAuthor) {
      metaAuthor.setAttribute('content', author);
    } else {
      metaAuthor = document.createElement('meta');
      metaAuthor.name = 'author';
      metaAuthor.content = author;
      document.head.appendChild(metaAuthor);
    }

    // Update or create Open Graph tags
    updateOrCreateMetaTag('property', 'og:title', title);
    updateOrCreateMetaTag('property', 'og:description', description);
    updateOrCreateMetaTag('property', 'og:url', url);
    updateOrCreateMetaTag('property', 'og:image', image);
    updateOrCreateMetaTag('property', 'og:type', type);
    updateOrCreateMetaTag('property', 'og:site_name', 'Sulistio Portfolio');

    // Update or create Twitter Card tags
    updateOrCreateMetaTag('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMetaTag('name', 'twitter:title', title);
    updateOrCreateMetaTag('name', 'twitter:description', description);
    updateOrCreateMetaTag('name', 'twitter:image', image);
    updateOrCreateMetaTag('name', 'twitter:url', url);

    // Update or create canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', url);
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      canonicalLink.href = url;
      document.head.appendChild(canonicalLink);
    }

    // Update or create title meta tag
    updateOrCreateMetaTag('name', 'title', title);

    // Update or create robots meta
    updateOrCreateMetaTag('name', 'robots', 'index, follow');

    // Update or create theme-color meta
    updateOrCreateMetaTag('name', 'theme-color', '#0ea5e9');

  }, [title, description, keywords, url, image, type, author]);

  // Helper function to update or create meta tags
  const updateOrCreateMetaTag = (attribute, attributeValue, content) => {
    let element = document.querySelector(`meta[${attribute}="${attributeValue}"]`);
    if (element) {
      element.setAttribute('content', content);
    } else {
      element = document.createElement('meta');
      element.setAttribute(attribute, attributeValue);
      element.setAttribute('content', content);
      document.head.appendChild(element);
    }
  };

  return null;
};

export default SEO;