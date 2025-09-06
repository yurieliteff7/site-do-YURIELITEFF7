document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation buttons and content sections
    const navButtons = document.querySelectorAll('.nav-button');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Add click event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all content sections
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Show corresponding content section
            const category = this.dataset.category || 'inicio';
            const targetSection = document.getElementById(category);
            
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
    
    // Handle tool buttons
    const toolButtons = document.querySelectorAll('.tool-btn');
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            const toolName = this.previousElementSibling.previousElementSibling.textContent;
            
            // Add a simple animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // You can add actual functionality here
            console.log(`Clicked on tool: ${toolName}`);
            
            // Example: Show a simple alert (you can replace this with actual functionality)
            setTimeout(() => {
                alert(`Abrindo ferramenta: ${toolName}`);
            }, 200);
        });
    });
    
    // Add smooth scrolling for better UX
    function smoothScrollTo(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        const activeButton = document.querySelector('.nav-button.active');
        const buttons = Array.from(navButtons);
        const currentIndex = buttons.indexOf(activeButton);
        
        switch(e.key) {
            case 'ArrowUp':
                e.preventDefault();
                if (currentIndex > 0) {
                    buttons[currentIndex - 1].click();
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (currentIndex < buttons.length - 1) {
                    buttons[currentIndex + 1].click();
                }
                break;
        }
    });
    
    // Add some interactive animations
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add loading animation for buttons
    function addLoadingState(button) {
        const originalText = button.textContent;
        button.textContent = 'Carregando...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 1500);
    }
    
    // Apply loading animation to tool buttons
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            addLoadingState(this);
        });
    });
    
    // Initialize with no button selected
    // The first button will only be active when clicked
});