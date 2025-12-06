var btn1 = document.querySelector("#btn1")
var btn2 = document.querySelector("#btn2")
btn1.addEventListener("click", function () {
    Notification.requestPermission()
})


btn2.addEventListener("click", function () {
    var img = "https://cdn-icons-png.flaticon.com/512/733/733585.png";
    var text = "👋 Hey there!, you are at Malviya's site";
    new Notification(text, { icon: img });
})
