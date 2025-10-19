function saveData() {
  const name = document.getElementById("name").value;
  const id = document.getElementById("id").value;
  const subject = document.getElementById("subject").value;
  const type = document.getElementById("type").value;

  if (!name || !id || !subject || !type) {
    alert("يرجى إدخال جميع البيانات أولاً");
    return;
  }

  // حفظ بيانات الطالب لاستخدامها لاحقًا
  localStorage.setItem("studentData", JSON.stringify({ name, id }));

  // تسجيل الحضور
  registerAttendance(name, id, subject, type);

  document.getElementById("form").innerHTML =
    `<p>✅ تم تسجيل حضورك بنجاح في ${type === "Lecture" ? "المحاضرة" : "السكشن"} لمادة ${subject}</p>`;
}

function registerAttendance(name, id, subject, type) {
  const date = new Date();
  const time = date.toLocaleTimeString();
  const day = date.toLocaleDateString();

  let attendanceList = JSON.parse(localStorage.getItem("attendanceList")) || [];
  attendanceList.push({ name, id, subject, type, day, time });
  localStorage.setItem("attendanceList", JSON.stringify(attendanceList));
}

// تحميل الصفحة → استرجاع بيانات الطالب إن وُجدت
window.onload = () => {
  const data = localStorage.getItem("studentData");
  if (data) {
    const student = JSON.parse(data);
    document.getElementById("name").value = student.name;
    document.getElementById("id").value = student.id;
  }
};
