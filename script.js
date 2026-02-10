/**
 * Orange Boost - Landing Page Script
 * Focus: Conversion optimization with sticky CTA
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Sticky WhatsApp button visibility
    const stickyCta = document.querySelector('.sticky-cta');
    const heroSection = document.querySelector('.hero');
    
    const toggleStickyCta = () => {
        if (!heroSection) return;
        
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        
        if (heroBottom < 0) {
            stickyCta.style.display = 'block';
            stickyCta.style.opacity = '1';
            stickyCta.style.transform = 'translateY(0)';
        } else {
            stickyCta.style.opacity = '0';
            stickyCta.style.transform = 'translateY(20px)';
            setTimeout(() => {
                if (heroSection.getBoundingClientRect().bottom >= 0) {
                    stickyCta.style.display = 'none';
                }
            }, 300);
        }
    };
    
    stickyCta.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toggleStickyCta();
    
    window.addEventListener('scroll', toggleStickyCta);
});
