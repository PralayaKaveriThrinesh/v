document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const landingSection = document.getElementById('valentine-landing');
    const gallerySection = document.getElementById('main-gallery');
    const galleryContainer = document.querySelector('.flex-gallery');

    // --- Valentine Logic --- //

    // Make the 'No' button run away
    const moveNoButton = () => {
        // Move button to body to escape the glass card constraints
        if (noBtn.parentNode !== document.body) {
            document.body.appendChild(noBtn);
        }

        // Calculate safe random positions within the viewport
        const maxX = window.innerWidth - noBtn.offsetWidth;
        const maxY = window.innerHeight - noBtn.offsetHeight;

        // Generate random positions
        let randomX = Math.floor(Math.random() * maxX);
        let randomY = Math.floor(Math.random() * maxY);

        // Constraint check
        if (randomX < 0) randomX = 0;
        if (randomY < 0) randomY = 0;

        // Apply new position
        noBtn.style.position = 'fixed'; // Use fixed to position relative to viewport
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = '1000'; // Ensure it's on top

        // Add a little rotation for fun
        const rotation = (Math.random() * 30) - 15;
        noBtn.style.transform = `rotate(${Math.random() * 360}deg)`;
    };

    noBtn.addEventListener('click', moveNoButton);
    noBtn.addEventListener('mouseover', moveNoButton); // Desktop hover
    noBtn.addEventListener('touchstart', moveNoButton); // Mobile touch

    // Handle 'Yes' click
    yesBtn.addEventListener('click', () => {
        // Hide the 'No' button immediately so it doesn't persist
        noBtn.style.display = 'none';

        // Simple transition: Fade out landing, show gallery
        landingSection.style.transition = 'opacity 0.8s ease';
        landingSection.style.opacity = '0';

        setTimeout(() => {
            landingSection.style.display = 'none';
            gallerySection.classList.remove('hidden');
            // Scroll to top just in case
            window.scrollTo(0, 0);

            // Optional: Confetti or simple alert? User asked for "warm welcome"
            // Let's create a temporary welcome bloom
            createWelcomeBloom();
        }, 800);
    });

    const createWelcomeBloom = () => {
        // Create a quick overlay text or hearts
        const bloom = document.createElement('div');
        bloom.style.position = 'fixed';
        bloom.style.inset = '0';
        bloom.style.display = 'flex';
        bloom.style.justifyContent = 'center';
        bloom.style.alignItems = 'center';
        bloom.style.fontSize = '4rem';
        bloom.style.color = '#e84393';
        bloom.style.zIndex = '100';
        bloom.style.pointerEvents = 'none';
        bloom.innerHTML = '❤️ YAY! ❤️';
        bloom.style.animation = 'bloomFade 2s ease-out forwards';

        document.body.appendChild(bloom);

        // Add animation keyframe dynamically if not in CSS
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes bloomFade {
                0% { opacity: 0; transform: scale(0.5); }
                50% { opacity: 1; transform: scale(1.2); }
                100% { opacity: 0; transform: scale(1.5); display: none;}
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => bloom.remove(), 2000);
    };


    // --- Gallery Logic --- //

    // Generate 21 images
    const totalImages = 21;

    for (let i = 1; i <= totalImages; i++) {
        const item = document.createElement('div');
        item.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = `${i}.jpeg`;
        img.alt = `Memory ${i}`;
        // Optimization: Lazy load
        img.loading = 'lazy';

        item.appendChild(img);
        galleryContainer.appendChild(item);
    }
});
