function changeCombColor() {
    comb = document.getElementById("comb");
    comb.style.backgroundColor = 'white';

    setTimeout(function() {
        div.style.backgroundColor = 'yellow'; // Gradually transition back to yellow
    }, 0);
}