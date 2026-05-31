
document.addEventListener('DOMContentLoaded', function() {
const slideUp = (target, duration=300) => {
        target.style.transitionProperty = 'height, margin, padding';
        target.style.transitionDuration = duration + 'ms';
        target.style.boxSizing = 'border-box';
        target.style.height = target.offsetHeight + 'px';
        target.offsetHeight; // Force repaint
        target.style.overflow = 'hidden';
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        window.setTimeout(() => {
            target.style.display = 'none';
            target.style.removeProperty('height');
            target.style.removeProperty('padding-top');
            target.style.removeProperty('padding-bottom');
            target.style.removeProperty('margin-top');
            target.style.removeProperty('margin-bottom');
            target.style.removeProperty('overflow');
            target.style.removeProperty('transition-duration');
            target.style.removeProperty('transition-property');
        }, duration);
    };

    const slideDown = (target, duration=300) => {
        target.style.removeProperty('display');
        let display = window.getComputedStyle(target).display;
        if (display === 'none') display = 'block';
        target.style.display = display;
        let height = target.offsetHeight;
        target.style.overflow = 'hidden';
        target.style.height = 0;
        target.style.paddingTop = 0;
        target.style.paddingBottom = 0;
        target.style.marginTop = 0;
        target.style.marginBottom = 0;
        target.offsetHeight; // Force repaint
        target.style.boxSizing = 'border-box';
        target.style.transitionProperty = "height, margin, padding";
        target.style.transitionDuration = duration + 'ms';
        target.style.height = height + 'px';
        target.style.removeProperty('padding-top');
        target.style.removeProperty('padding-bottom');
        target.style.removeProperty('margin-top');
        target.style.removeProperty('margin-bottom');
        window.setTimeout(() => {
            target.style.removeProperty('height');
            target.style.removeProperty('overflow');
            target.style.removeProperty('transition-duration');
            target.style.removeProperty('transition-property');
        }, duration);
    };

    const slideToggle = (target, duration=300) => {
        if (window.getComputedStyle(target).display === 'none') {
            return slideDown(target, duration);
        } else {
            return slideUp(target, duration);
        }
    };
  

    //  STICKY HEADER EFFECT
    const mainNav = document.querySelector('.main-nav-bar');
    if (mainNav) {
        // Calculate distance from top where the nav starts
        let navOffset = mainNav.getBoundingClientRect().top + window.scrollY;

        window.addEventListener('scroll', function() {
            if (window.scrollY > navOffset) {
                mainNav.classList.add('is-sticky');
                document.body.style.paddingTop = mainNav.offsetHeight + 'px';
            } else {
                mainNav.classList.remove('is-sticky');
                document.body.style.paddingTop = '0px';
            }
        });
    }

    //  MOBILE MENU TOGGLE
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNavigation = document.querySelector('.main-navigation');

    if (mobileMenuToggle && mainNavigation) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('is-active');
            slideToggle(mainNavigation, 300);
        });
    }

    // MOBILE SUB-MENU TOGGLE
    const menuItemsHasDropdown = document.querySelectorAll('.menu-item.has-dropdown > a');
    
    menuItemsHasDropdown.forEach(function(item) {
        item.addEventListener('click', function(e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                const subMenu = this.nextElementSibling;
                const parentLi = this.parentElement;

                slideToggle(subMenu, 300);
                parentLi.classList.toggle('is-open');
                
                // Close siblings
                const siblings = Array.from(parentLi.parentElement.children).filter(child => child !== parentLi && child.classList.contains('has-dropdown'));
                siblings.forEach(function(sibling) {
                    sibling.classList.remove('is-open');
                    const siblingSubMenu = sibling.querySelector('.sub-menu');
                    if (siblingSubMenu && window.getComputedStyle(siblingSubMenu).display !== 'none') {
                        slideUp(siblingSubMenu, 300);
                    }
                });
            }
        });
    });

    //  ACCORDION DROPDOWN TOGGLE (Consultation Office Locations)
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(function(header) {
        header.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            const parentItem = this.closest('.accordion-item');
            const content = parentItem.querySelector('.accordion-content');
            const icon = this.querySelector('.accordion-icon');

            if (parentItem.classList.contains('is-active')) {
                // Close if currently active
                parentItem.classList.remove('is-active');
                slideUp(content, 200);
                if (icon) icon.innerHTML = '&#9660;'; 
            } else {
                // Close siblings
                const siblings = Array.from(parentItem.parentElement.children).filter(child => child !== parentItem && child.classList.contains('accordion-item'));
                siblings.forEach(function(sibling) {
                    sibling.classList.remove('is-active');
                    const siblingContent = sibling.querySelector('.accordion-content');
                    if (siblingContent && window.getComputedStyle(siblingContent).display !== 'none') {
                        slideUp(siblingContent, 200);
                    }
                    const siblingIcon = sibling.querySelector('.accordion-icon');
                    if (siblingIcon) siblingIcon.innerHTML = '&#9660;';
                });

                // Open clicked
                parentItem.classList.add('is-active');
                slideDown(content, 200);
                if (icon) icon.innerHTML = '&#9650;'; 
            }
        });
    });

    // Handle window resize gracefully
    window.addEventListener('resize', function() {
        if (window.innerWidth > 991) {
            if (mainNavigation) mainNavigation.style.display = '';
            document.querySelectorAll('.sub-menu').forEach(el => el.style.display = '');
            if (mobileMenuToggle) mobileMenuToggle.classList.remove('is-active');
        } else {
            if (mobileMenuToggle && !mobileMenuToggle.classList.contains('is-active')) {
                if (mainNavigation) mainNavigation.style.display = 'none';
            }
        }
    });
});
