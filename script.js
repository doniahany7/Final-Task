// تفاعل بسيط باستخدام JavaScript
const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeButton");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلاً وسهلاً بك في تقريري عن الذكاء الاصطناعي التوليدي! أتمنى لك قراءة مفيدة.";
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "العودة إلى لون الخلفية الأصلي";
    } else {
        themeButton.textContent = "تغيير لون الخلفية";
    }
});
