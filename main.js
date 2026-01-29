let i = 0, j = 0, isDeleting = false, current = "", wait = 1200;
const typedText = document.getElementById('typed-text');

const words = typedText.dataset.words.split(',');

function typeLoop() {
    if (!typedText) return;
    let full = words[i];
    if (isDeleting) {
        current = full.substring(0, j--);
    } else {
        current = full.substring(0, j++);
    }
    typedText.textContent = current;

    if (!isDeleting && j > full.length) {
        isDeleting = true;
        setTimeout(typeLoop, wait);
    } else if (isDeleting && j < -1) {
        isDeleting = false;
        i = (i + 1) % words.length;
        setTimeout(typeLoop, 400);
    } else {
        setTimeout(typeLoop, isDeleting ? 40 : 80);
    }
}
typeLoop();