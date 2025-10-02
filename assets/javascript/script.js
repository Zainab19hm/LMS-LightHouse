  // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }

    var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});

ScrollReveal().reveal('.left-box' , {
    delay: 200,
    duration: 400,
    distance: '50px',
    origin: 'left',
    easing: 'ease-in-out',
});
ScrollReveal().reveal('.center-box' , {
    delay: 200,
    duration: 400,
    distance: '50px',
    origin: 'bottom',
    easing: 'ease-in-out',
});
ScrollReveal().reveal('.right-box' , {
    delay: 200,
    duration: 400,
    distance: '50px',
    origin: 'right',
    easing: 'ease-in-out',
});





ScrollReveal().reveal('.course-1' , {
    delay: 100,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-2' , {
    delay: 250,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-3' , {
    delay: 400,
    duration: 400,
    scale: 1.03,
 easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-4' , {
    delay: 550,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-5' , {
    delay: 700,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-6' , {
    delay: 850,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-7' , {
    delay: 1000,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});
ScrollReveal().reveal('.course-8' , {
    delay: 1150,
    duration: 400,
    scale: 1.03,
     easing: 'ease-in-out',
});





// swiper
document.addEventListener('DOMContentLoaded', function() {
        const swiper = new Swiper('.mySwiper', {
            // Optional parameters
            direction: 'horizontal',
            loop: true, // لتمكين التمرير اللانهائي

            // If we need pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },

           
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            // Responsive breakpoints
            breakpoints: {
                640: { // sm screens
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: { // md screens
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                1024: { // lg screens
                    slidesPerView: 3,
                    spaceBetween: 40,
                },
                1280: { // xl screens
                    slidesPerView: 4,
                    spaceBetween: 40,
                },
            },
        });
    });