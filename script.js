// Image Upload Preview Logic
const imageInput = document.getElementById('imageInput');
const displayImg = document.getElementById('displayImg');

imageInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            displayImg.src = e.target.result;
        }
        reader.readAsDataURL(file);
    }
});

// Download/Print Function
function generatePDF() {
    // Show a small alert to tell the user what to do
    alert("Pro Tip: Destination mein 'Save as PDF' select karein.");
    window.print();
}

// Add Staggered Reveal on Load
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section, .side-section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transition = 'all 0.6s ease';
        setTimeout(() => {
            section.style.opacity = '1';
        }, 200 * index);
    });
});