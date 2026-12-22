var close = document.getElementById("myClose")
var button = document.getElementById("myButton");
var modal = document.getElementById("myModal");
var modalBut = document.getElementById("myModalButton")
var sendBut = document.getElementById("sendBut")
var content = document.getElementById("myContent")
var menuTrigger = document.getElementById("menuTrigger")
var headerMenu = document.getElementById("headerMenu")

menuTrigger.onclick = function() {
    $("#headerMenu").slideToggle(500);
}

$("#headerMenu a").click(function() {
    if (headerMenu.style.display === "block") {
        $("#headerMenu").slideUp(500);
    }
});




button.onclick = function() {
    modal.style.display = "block";
}

close.onclick = function() {
    content.style.opacity = "0";
    setTimeout(opacity2, 350);

}

close.onmouseenter = function() {
    myClose.style.fontSize = "60px"
}

close.onmouseleave = function() {
    myClose.style.fontSize = "";
}

modalBut.onclick = function() {
    alert("Сообщение доставлено!");
}

sendBut.onclick = function() {
    alert("Сообщение доставлено!");
}

function opacity1() {
    content.style.opacity = "1";
}

function opacity2() {
    modal.style.display = "";
}

button.onclick = function() {
    modal.style.display = "block";
    setTimeout(opacity1, 100);
}
