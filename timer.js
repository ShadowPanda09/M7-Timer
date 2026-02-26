var start = document.getElementById("startTimer");
var stop3 = document.getElementById("stopTimer");
var reset = document.getElementById("resetTimer");
var timer = document.getElementById("timer");
var i = 1;
var time;
var on = false;

function startFunc(){
    function g (){
        timer.innerHTML = i;
        i++;
    }
    if (on == false){
        time = window.setInterval(g, 1000);
        on = true
    }
}

start.addEventListener("click", startFunc)
stop3.addEventListener("click", function(){
    clearInterval(time);
    on = false;
})
reset.addEventListener("click", function() {
    i = 0;
    timer.innerHTML = i;
    clearInterval(time);
    on = false;
})