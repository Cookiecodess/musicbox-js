function changeCombColor() {
    comb = document.getElementById("comb");

    console.log("changeCombColor() accessed");

    var lightness = 100;
    function iterate() {
        if (lightness > 57.06) { 
            console.log(lightness);
            
            comb.style.backgroundColor = `hsl(48.68, 58.83%, ${lightness}%`;
            lightness -= 1;
            setTimeout(iterate, 10); // second param is duration in milliseconds.
        }
    }    
    iterate(); // Start the loop
}