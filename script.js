document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const questionBox = document.getElementById('question-box');
    const successBox = document.getElementById('success-box');

    // Handle initial state of No button to allow absolute positioning calculations
    // We keep it in flow initially, but once hovered, we move it to fixed/absolute content.

    const moveNoButton = () => {
        // Construct bounds within the container/question-box
        // We want it to stay "inside the home" (container)
        const containerRect = questionBox.getBoundingClientRect();
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        // We want to move it relative to the container
        // Current implementation used fixed/absolute relative to viewport.
        // Let's make it absolute relative to the question-box.
        // First time, we might need to change its position type if not already.

        // Calculate max boundaries within the question box
        // To make it "Go Up or Left", we can try to bias the random position 
        // to be towards the top-left or just general random within the box.
        // Given the user said "GOES UP OR IT GOES LEFT", let's ensure it doesn't just disappear.

        const maxLeft = containerRect.width - btnWidth;
        const maxTop = containerRect.height - btnHeight;

        // Generate random positions
        let newLeft = Math.floor(Math.random() * maxLeft);
        let newTop = Math.floor(Math.random() * maxTop);

        // Simple bias: if we can, prefer upper half or left half occasionally
        // But strictly keeping it inside the box satisfies "Inside the home"

        noBtn.style.position = 'absolute';
        noBtn.style.left = `${newLeft}px`;
        noBtn.style.top = `${newTop}px`;

        // Ensure z-index is high
        noBtn.style.zIndex = '1000';
    };

    // Events for Desktop
    noBtn.addEventListener('mouseover', moveNoButton);

    // Events for Touch (optional, try to move on touchstart before click registers)
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveNoButton();
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Just in case they capture it
        moveNoButton();
    });

    yesBtn.addEventListener('click', () => {
        yesBtn.style.transform = "scale(0.95)";
        setTimeout(() => {
            questionBox.style.display = 'none';
            successBox.classList.remove('hidden');

            // Add confetti or extra effect here if desired (optional)
        }, 100);
    });
});
