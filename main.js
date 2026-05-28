let score = 0;
const circle = document.getElementById('circle');
const showing = document.getElementById('score-showing');
circle.onclick = function() {
    score++;
    showing.innerHTML = score;
};