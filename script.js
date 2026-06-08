// แสดงข้อความต้อนรับเมื่อเปิดเว็บ
window.onload = function () {
    alert("ยินดีต้อนรับเข้าสู่เว็บไซต์แนะนำตัว");
};

// แสดงวันและเวลาปัจจุบัน
const now = new Date();

const dateText =
    now.toLocaleDateString("th-TH") +
    " " +
    now.toLocaleTimeString("th-TH");

document.getElementById("datetime").innerHTML =
    "เข้าใช้งานเมื่อ : " + dateText;


// แสดงข้อมูลเพิ่มเติม
function showInfo() {

    alert(
        "ชื่อ : นายสมชาย ใจดี\n" +
        "สาขา : เทคโนโลยีสารสนเทศ\n" +
        "ความสามารถ : HTML, CSS, JavaScript, MySQL"
    );

}


// เปลี่ยนสีกรอบรูปเมื่อคลิก
document.getElementById("profile-img")
.addEventListener("click", function(){

    this.style.borderColor = "red";

});