let currentNumber = "";
let time = 7;
let timer;

function st() {

   currentNumber = Math.floor(Math.random() *900000000) + 1;
    document.getElementById("number").innerText = currentNumber;
    document.getElementById("input").value ="";


}
document.getElementById("input").addEventListener("input", function() {
    if (this.value == currentNumber) {
        alert("ถูกหวะเอาดี")
        clearInterval(timer);
        time = 7;
        st();
        s();
    
    }else if (this.value.length >= currentNumber.toString(). length) {
        window.location.href = "https://youtu.be/u8UdAAX_n28?si=GhxMrGwkVpK86_-Y"
    }
    clearInterval(timer);
    time = 7;
    s();
});
function s() {
    timer = setInterval(function() {
        time--;
        document.getElementById("time").innerText = "เวรวย" + time;
        if (time <= 0){
            clearInterval(timer)
            alert("หมดเวรวย");
        }
    }, 1000);
}