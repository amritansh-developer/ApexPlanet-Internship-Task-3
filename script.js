const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const postsContainer = document.getElementById('posts-container');
const newsletterForm = document.getElementById('newsletter-form');

if(hamburger) {
    hamburger.addEventListener('click', ()=>{
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-menu a').forEach(link=>{
    link.addEventListener('click', ()=>{
        navMenu.classList.remove('active');
    });
});

const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        excerpt: "Learn the basics of HTML, CSS, and JavaScript in this beginner-friendly guide...",
        category: "Programming",
        date: "March 15, 2024",
        image: "images/blog1.jpg",
        url: "posts/post1.html"
    },
    {
        id: 2,
        title: "10 Tips for Better Code",
        excerpt: "Improve your coding skills with these practical tips and best practices...",
        category: "Tips",
        date: "March 12, 2024",
        image: "images/blog2.jpg",
        url: "posts/post2.html"
    },
    {
        id: 3,
        title: "Understanding JavaScript Functions",
        excerpt: "A deep dive into functions, closures, and scope in JavaScript...",
        category: "JavaScript",
        date: "March 10, 2024",
        image: "images/blog3.jpg",
        url: "posts/post3.html"
    }
];

function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img=>imageObserver.observe(img));
}

function loadPosts() {
    if(!postsContainer) return;
    
    postsContainer.innerHTML = '';
    
    blogPosts.forEach(post=>{
        const postCard = document.createElement('article');
        postCard.className = 'post-card';
        
        postCard.innerHTML = `
            <img class="post-image" data-src="${post.image}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect width='300' height='200' fill='%23f4f4f4'/%3E%3C/svg%3E" alt="${post.title}">
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <div class="post-meta">${post.date}</div>
                <p>${post.excerpt}</p>
                <a href="${post.url}" class="read-more">Read More →</a>
            </div>
        `;
        
        postsContainer.appendChild(postCard);
    });
    
    lazyLoadImages();
}

if(newsletterForm) {
    newsletterForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if(email) {
            let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
            if(!subscribers.includes(email)) {
                subscribers.push(email);
                localStorage.setItem('subscribers', JSON.stringify(subscribers));
                alert('Thanks for subscribing!');
                newsletterForm.reset();
            } else {
                alert('You are already subscribed!');
            }
        }
    });
}

function loadComments(postId) {
    const comments = JSON.parse(localStorage.getItem(`comments_${postId}`)) || [];
    const commentsContainer = document.getElementById('comments-container');
    
    if(!commentsContainer) return;
    
    if(comments.length === 0) {
        commentsContainer.innerHTML = '<p>No comments yet. Be the first to comment!</p>';
        return;
    }
    
    commentsContainer.innerHTML = comments.map(comment=>`
        <div class="comment">
            <div class="comment-author">${comment.name}</div>
            <div class="comment-date">${comment.date}</div>
            <p>${comment.text}</p>
        </div>
    `).join('');
}

function addComment(postId) {
    const nameInput = document.getElementById('comment-name');
    const textInput = document.getElementById('comment-text');
    
    if(!nameInput || !textInput) return;
    
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    
    if(!name || !text) {
        alert('Please fill in all fields');
        return;
    }
    
    const comments = JSON.parse(localStorage.getItem(`comments_${postId}`)) || [];
    
    comments.push({
        name: name,
        text: text,
        date: new Date().toLocaleDateString()
    });
    
    localStorage.setItem(`comments_${postId}`, JSON.stringify(comments));
    
    nameInput.value = '';
    textInput.value = '';
    
    loadComments(postId);
}

function searchPosts() {
    const searchInput = document.getElementById('search-input');
    if(!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const filteredPosts = blogPosts.filter(post=> 
        post.title.toLowerCase().includes(searchTerm) || 
        post.excerpt.toLowerCase().includes(searchTerm)
    );
    
    displaySearchResults(filteredPosts);
}

function displaySearchResults(posts) {
    const resultsContainer = document.getElementById('search-results');
    if(!resultsContainer) return;
    
    if(posts.length === 0) {
        resultsContainer.innerHTML = '<p>No posts found</p>';
        return;
    }
    
    resultsContainer.innerHTML = posts.map(post=>`
        <div class="search-result">
            <a href="${post.url}">${post.title}</a>
            <p>${post.excerpt.substring(0,100)}...</p>
        </div>
    `).join('');
}

const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '↑';
scrollBtn.className = 'scroll-top';
scrollBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 10px 15px;
    background: #3498db;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    display: none;
`;

document.body.appendChild(scrollBtn);

window.addEventListener('scroll', ()=>{
    if(window.scrollY > 300) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
});

scrollBtn.addEventListener('click', ()=>{
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.addEventListener('DOMContentLoaded', ()=>{
    loadPosts();
    
    if(window.location.pathname.includes('post')) {
        const postId = new URLSearchParams(window.location.search).get('id');
        if(postId) loadComments(postId);
    }
});

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = ()=>{
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const searchInput = document.getElementById('search-input');
if(searchInput) {
    searchInput.addEventListener('input', debounce(searchPosts, 300));
}