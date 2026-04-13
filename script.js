$(document).ready(function() {
    // Current Year for Footer
    $('#year').text(new Date().getFullYear());

    // Sticky Navbar & Background Change on Scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
            if($('body').hasClass('dark-mode')) {
                $('.navbar').removeClass('navbar-light').addClass('navbar-dark');
            } else {
                $('.navbar').removeClass('navbar-dark').addClass('navbar-light');
            }
        } else {
            $('.navbar').removeClass('scrolled');
            // Transparent navbar depends on hero background
            $('.navbar').removeClass('navbar-light navbar-dark');
        }
    });

    // Smooth Scrolling for navigation links
    $('a.nav-link, a.btn').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70 // Offset for sticky navbar
            }, 800, function(){
                // Update URL hash without jumping
                if(history.pushState) {
                    history.pushState(null, null, hash);
                } else {
                    window.location.hash = hash;
                }
            });
            // Close mobile menu on click
            $('.navbar-collapse').collapse('hide');
        }
    });

    // Scroll Reveal Animation
    function reveal() {
        var reveals = $('.reveal');
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = $(window).height();
            var elementTop = reveals.eq(i).offset().top - $(window).scrollTop();
            var elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals.eq(i).addClass('active');
            }
        }
    }
    $(window).on('scroll', reveal);
    reveal(); // Trigger on initial load

    // Dark Mode Toggle
    $('#theme-toggle').on('click', function() {
        $('body').toggleClass('dark-mode');
        var icon = $(this).find('i');
        if($('body').hasClass('dark-mode')) {
            icon.removeClass('fa-moon').addClass('fa-sun');
            if($(window).scrollTop() > 50) {
                $('.navbar').removeClass('navbar-light').addClass('navbar-dark');
            }
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
            if($(window).scrollTop() > 50) {
                $('.navbar').removeClass('navbar-dark').addClass('navbar-light');
            }
        }
    });

    // Simple Form Validation & Submission Intercept
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        var name = $('#name').val();
        var email = $('#email').val();
        var message = $('#message').val();

        if(name && email && message) {
            $('#formStatus').removeClass('d-none text-danger').addClass('text-success')
                .text('Thank you, ' + name + '! Your message has been sent successfully.');
            $(this).trigger('reset'); // Clear form
        } else {
            $('#formStatus').removeClass('d-none text-success').addClass('text-danger')
                .text('Please fill out all required fields.');
        }
    });
});