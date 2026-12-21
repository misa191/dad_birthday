
function blowCandles() {
    // Лаануудыг унтраах
    const flames = document.querySelectorAll(".flame");

    flames.forEach(function(flame) {
        flame.style.display = "none";
    });

    // Мэндчилгээ гаргах
    document.getElementById("message").innerHTML =
        "🎉 ТӨРСӨН ӨДРИЙН МЭНД ХҮРГЭЕ, ААВ! ❤️<br><br>" +
        "Хайртай шүү! 💙";
}
