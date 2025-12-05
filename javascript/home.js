document.addEventListener('DOMContentLoaded', function() {
    // Testimonial slider
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const indicators = document.querySelectorAll('.testimonial-indicators .indicator');
    let currentSlide = 0;
    
    // Initialize slider
    showSlide(currentSlide);
    
    // Auto slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showSlide(currentSlide);
    }, 5000);
    
    // Indicator click
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    function showSlide(index) {
        // Hide all slides
        testimonialCards.forEach(card => {
            card.style.display = 'none';
        });
        
        // Remove active class from all indicators
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Show current slide
        testimonialCards[index].style.display = 'block';
        
        // Add active class to current indicator
        indicators[index].classList.add('active');
    }
    
    // Add responsive slider styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 992px) {
            .testimonials-slider {
                display: block;
            }
            
            .testimonial-card {
                display: none;
                margin-bottom: 2rem;
            }
        }
    `;
    
    document.head.appendChild(style);
});