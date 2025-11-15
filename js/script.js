document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // --- 2. Placeholder Data (Updated with Gokarnath Temple) ---
    // NOTE: Replace ALL 'example.com' links with your own working images.
    const blogData = [
        { id: 1, title: "The Ultimate Kudla Food Guide: Ghee Roast & Kori Rotti", category: "Food", tags: ["local", "cuisine", "mangalore", "ghee-roast"], author: "Ravi K.", date: "2025-10-01", 
            image: 'https://example.com/kori-rotti-vibrant.jpg', 
            snippet: 'A deep dive into the legendary spicy and flavorful delicacies that define Mangalorean cuisine. We trace the origins of Chicken Ghee Roast and provide a map to the best local joints.' },
        
        { id: 2, title: "Tannirbhavi Beach: Escape the Crowd for the Perfect Sunset", category: "Destinations", tags: ["beach", "sunset", "serene", "coastal"], author: "Priya S.", date: "2025-09-25", 
            image: 'https://example.com/tannirbhavi-beach-serene.jpg', 
            snippet: 'A detailed guide on reaching this serene spot via ferry, finding the lighthouse, and the best photography tips for capturing the incredible Arabian Sea sunset.' },
        
        { id: 3, title: "Kadri Manjunath Temple: A Thousand Years of History", category: "Culture", tags: ["temple", "history", "architecture", "spiritual"], author: "Deepak H.", date: "2025-09-18", 
            image: 'https://example.com/kadri-temple-detail.jpg', 
            snippet: 'Uncover the ancient history, unique architecture, and spiritual significance of the Kadri Manjunath Temple. Learn about the Lokeshwara statue and the stunning laterite structure.' },
            
        { id: 4, title: "Day Trip to Udupi: A Spiritual and Coastal Journey", category: "Destinations", tags: ["daytrip", "udupi", "spiritual", "matha"], author: "Ravi K.", date: "2025-09-10", 
            image: 'https://example.com/udupi-krishna-matha-vibrant.jpg', 
            snippet: 'Everything you need to plan a comprehensive day trip to Udupi, focusing on the cultural significance of the Sri Krishna Matha and the nearby pristine beaches.' },
        
        { id: 5, title: "Panambur Beach Festival: Boat Races and Culture", category: "Events", tags: ["beach", "festival", "culture", "sport"], author: "Aisha M.", date: "2025-08-05", 
            image: 'https://example.com/panambur-festival-action.jpg', 
            snippet: 'A look at the exhilarating annual festival. Detailed schedules, safety tips for viewing water sports, and interviews with local fishermen about the tradition.' },

        { id: 6, title: "Sultan Battery: The Legacy of Tipu Sultan", category: "Destinations", tags: ["history", "fort", "river", "viewpoint"], author: "Arjun P.", date: "2025-07-10", 
            image: 'https://example.com/sultan-battery-overlooking.jpg', 
            snippet: 'Explore the historical significance of the watchtower built by Tipu Sultan. We discuss the defense strategy and offer tips for the best river views from the top.' },
            
        { id: 7, title: "Pilikula Nisarga Dhama: Kudla's Eco-Adventure", category: "Destinations", tags: ["nature", "eco-park", "zoo", "science"], author: "Priya S.", date: "2025-06-25", 
            image: 'https://example.com/pilikula-nisarga-dhama-view.jpg', 
            snippet: 'A huge integrated park offering a detailed biological experience, a science center, and a beautiful lake. Perfect for families and nature enthusiasts.' },

        { id: 8, title: "The Story of Mangaladevi Temple: How Kudla Got its Name", category: "Culture", tags: ["temple", "history", "spiritual"], author: "Deepak H.", date: "2025-06-01", 
            image: 'https://example.com/mangala-devi-temple-detail.jpg', 
            snippet: 'A comprehensive account of the lore and history surrounding the Mangaladevi Temple, the 9th-century shrine from which the city of Mangalore derives its name.' },
            
        { id: 9, title: "Exploring the Colorful Fairs of Tulu Nadu", category: "Events", tags: ["culture", "festival", "rural"], author: "Ravi K.", date: "2025-05-15", 
            image: 'https://example.com/tulu-nadu-fair.jpg', 
            snippet: 'An immersive guide to the vibrant rural fairs of Tulu Nadu, focusing on the unique crafts, traditional food, and cultural performances you can witness.' },
            
        { id: 10, title: "Kudroli Gokarnath Temple: Dravidian Splendor & Dasara", category: "Culture", tags: ["temple", "spiritual", "dasara", "gokarnath"], author: "Deepak H.", date: "2025-04-10", 
            image: 'https://example.com/featured-gokarnath.jpg', 
            snippet: 'An in-depth look at the Gokarnath Temple, its social history, and the spectacular illumination display during the annual Mangalore Dasara festivities.' },
    ];

    const blogContainer = document.getElementById('blog-posts-container');
    const filterSelect = document.getElementById('category-filter');
    const sidebarRecentPostsContainer = document.getElementById('sidebar-recent-posts');
    const featuredContainer = document.getElementById('featured-posts-container');


    // Function to render main blog posts (for blog.html)
    const renderMainPosts = (posts) => {
        if (!blogContainer) return; 
        
        blogContainer.innerHTML = ''; 
        if (posts.length === 0) { blogContainer.innerHTML = '<p class="card-background" style="padding: 20px; text-align: center;">No deep-dive posts found in this category. Try another filter!</p>'; return; }

        posts.forEach(post => {
            const article = document.createElement('article');
            article.className = 'blog-post-card card-background'; 
            article.innerHTML = `
                <a href="post.html?id=${post.id}" class="image-link">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                </a>
                <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
                <p class="post-meta">By ${post.author} on ${post.date} | Category: <strong>${post.category}</strong></p>
                <p>${post.snippet}</p>
                <p>Tags: ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</p>
                <p><a href="post.html?id=${post.id}" class="btn btn-primary">Read Full Deep-Dive Story</a></p>
            `;
            blogContainer.appendChild(article);
        });
    };

    // Function to render sidebar recent posts (for blog.html)
    const renderSidebarRecentPosts = (posts) => {
        if (!sidebarRecentPostsContainer) return;

        sidebarRecentPostsContainer.innerHTML = '';
        const recentPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4); 

        recentPosts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'sidebar-recent-post';
            div.innerHTML = `
                <a href="post.html?id=${post.id}">
                    <img src="${post.image}" alt="${post.title} thumbnail" loading="lazy">
                </a>
                <div>
                    <a href="post.html?id=${post.id}">${post.title}</a>
                    <small>${post.category}</small>
                </div>
            `;
            sidebarRecentPostsContainer.appendChild(div);
        });
    };


    // --- 3. Dynamic Content Loading ---
    if (blogContainer) { // Run only on blog.html
        renderMainPosts(blogData);
        renderSidebarRecentPosts(blogData);
        
        filterSelect.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;
            const filteredPosts = (selectedCategory === 'all') 
                ? blogData 
                : blogData.filter(post => post.category === selectedCategory);
            renderMainPosts(filteredPosts);
        });
    }

    // --- 4. Home Page Featured Posts Update (for index.html) ---
    if (featuredContainer) {
        const featuredPosts = blogData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
        const featureCards = featuredContainer.querySelectorAll('.post-card');

        featureCards.forEach((card, index) => {
            if (featuredPosts[index]) {
                if (!card.querySelector('.post-image')) {
                    return; 
                }
                const truncatedSnippet = featuredPosts[index].snippet.substring(0, 70) + '...';
                
                card.querySelector('.post-image').src = featuredPosts[index].image;
                card.querySelector('.post-image').alt = featuredPosts[index].title;
                card.querySelector('h4').textContent = featuredPosts[index].title;
                card.querySelector('p').textContent = truncatedSnippet; 
                card.querySelector('a:last-child').href = `post.html?id=${featuredPosts[index].id}`;
            }
        });
    }
    
    // --- 5. Form Submission Handling ---
    const handleFormSubmit = (formId, successMessage) => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert(successMessage);
                form.reset();
            });
        }
    };

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert(`Thanks! Your exclusive Kudla deep-dive updates are on the way!`);
            newsletterForm.reset();
        });
    }

    handleFormSubmit('contact-form', "Thank you! Your detailed message has been sent to the admin team for follow-up.");
});