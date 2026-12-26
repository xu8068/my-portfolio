for (let i=1 ; i<=5; rray. i++){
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