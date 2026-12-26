const textArea = document.getElementById("textArea");
let charCount = document.getElementById("count");
const wordDelete = ["في", "إلى", "من", "على", "لـ", "و", "فـ", "أم", "أو", "بل", "ثم", "لا", "لكن", "حتى", "ذلك", "تلك", "أولئك", "هناك", "هنا", "هنالك", "هذا", "هذه", "هذان", "هاتان", "هؤلاء", "ما", "لم", "لن", "مع", "كما", "أي", "أين", "متى", "كيف", "لماذا", "كم", "هل", "ماذا", "لما", "أي", "أيا", "وا", "هيا", "يا", "آ", "آي", "الذي", "اللذان", "اللذين", "الذين", "التي", "اللتان", "اللتين", "اللاتي", "اللائي", "اللواتي"];
textArea.addEventListener("input", function () {
    const text = textArea.value;
    let words = text.trim().split(/\s+/);
    let filterWords = words.filter(word => !wordDelete.includes(word));
    if (text.length === 0) {
        charCount.innerHTML = "0";
    } else {
        charCount.textContent = filterWords.length;
    }
});