for (let i = 1; i <= 5; i++) {
     console.log("你好,我正在学习javascript!");
     
}

function sayWelcome() {

    let name = document.getElementById("visitorName").value;

    if (name.trim() === "") {

        document.getElementById("greetingText").innerText = "请先输入你的名字哦！";

    } else {

        document.getElementById("greetingText").innerText = "你好，" + name + "！很高兴认识你。";

    }

}
// 展开或收起作品详情
function toggleProjectDetails() {
    let details = document.getElementById("projectDetails");

    details.hidden = !details.hidden;
}
// 首页循环打字效果
document.addEventListener("DOMContentLoaded", function () {
    let title = document.getElementById("typingTitle");

    if (!title) return;

    let texts = [
        "你好，我是一个热爱技术的大学生。",
        "正在学习编程，探索 AI 的无限可能。",
        "喜欢中国历史，也热爱创造与分享。"
    ];

    let textIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        let currentText = texts[textIndex];

        if (!deleting) {
            title.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentText.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            title.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;

           if (charIndex === 0) {
    deleting = false;
    textIndex = (textIndex + 1) % texts.length;

    setTimeout(typeEffect, 500);
    return;
}
        }

        setTimeout(typeEffect, deleting ? 70 : 120);
    }

    typeEffect();
});
// 控制返回顶部按钮显示和隐藏
window.addEventListener("scroll", function () {
    let backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});
// 滚动到学习区域时，启动进度条动画
let learningSection = document.getElementById("learning");

if (learningSection) {
    let progressBars = learningSection.querySelectorAll(".progress-fill");
    let animated = false;

    window.addEventListener("scroll", function () {
        let sectionTop = learningSection.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight && !animated) {
            animated = true;

            progressBars.forEach(function (bar) {
                let targetWidth = bar.style.width;

                bar.style.width = "0";

                setTimeout(function () {
                    bar.style.width = targetWidth;
                }, 300);
            });
        }
    });
}