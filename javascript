document.addEventListener("DOMContentLoaded", function() {
    
    var mybutton = document.getElementById("backToTopBtn");

    if (mybutton) {
        mybutton.addEventListener("click", function() {
            document.body.scrollTop = 0; // Untuk Safari
            document.documentElement.scrollTop = 0; // Untuk Chrome, Firefox, IE dan Opera
        });
    }
});