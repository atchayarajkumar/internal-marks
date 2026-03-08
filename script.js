const table = document.getElementById("markTable");

// DARK MODE
function toggleMode() {
  document.body.classList.toggle("dark");
}

// ADD ROW
function addRow(name) {
  let row = table.insertRow();
  row.innerHTML = `
        <td>${name}</td>
        <td><input type="number"></td>
        <td><input type="number"></td>
        <td><input type="number"></td>
        <td><input type="number"></td>
        <td><input type="number"></td>
        <td class="i60 result">0</td>
        <td class="total result">0</td>
        <td><input type="number"></td>
        <td class="final result">0</td>
    `;
}

// ADD STUDENT
function addStudent() {
  let name = prompt("Student Name");
  if (!name) return;
  addRow(name);
}

// AUTO CALCULATION
setInterval(() => {
  let rows = document.querySelectorAll("#markTable tr");
  rows.forEach((row, i) => {
    if (i === 0) return;

    let inputs = row.querySelectorAll("input");
    let internal = Number(inputs[0].value);
    let a1 = Number(inputs[1].value);
    let a2 = Number(inputs[2].value);
    let m1 = Number(inputs[3].value);
    let m2 = Number(inputs[4].value);
    let grace = Number(inputs[5].value);

    let i60 = Math.round((internal * 60) / 100);
    let total = i60 + a1 + a2 + m1 + m2;
    let final = total + grace;

    row.querySelector(".i60").innerText = i60;
    row.querySelector(".total").innerText = total;
    row.querySelector(".final").innerText = final;

    inputs.forEach((input) => {
      if (input.value === "") {
        input.classList.add("empty");
        input.classList.remove("filled");
      } else {
        input.classList.add("filled");
        input.classList.remove("empty");
      }
    });
  });
}, 500);

// SEARCH STUDENT
document.getElementById("search").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  let rows = document.querySelectorAll("#markTable tr");
  rows.forEach((row, i) => {
    if (i === 0) return;
    let name = row.cells[0].innerText.toLowerCase();
    row.style.display = name.includes(value) ? "" : "none";
  });
});

// PDF DOWNLOAD using jsPDF-AutoTable
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("l", "pt", "a4");

  pdf.setFontSize(18);
  pdf.text("ST JOSEPH COLLEGE OF ENGINEERING AND TECHNOLOGY", 421, 40, {
    align: "center",
  });
  pdf.setFontSize(14);
  pdf.text("Computer Science and Engineering", 421, 60, { align: "center" });

  const data = [];
  const rows = document.querySelectorAll("#markTable tr");
  rows.forEach((row, i) => {
    if (i === 0) return;
    const inputs = row.querySelectorAll("input");
    const internal = inputs[0].value || 0;
    const a1 = inputs[1].value || 0;
    const a2 = inputs[2].value || 0;
    const m1 = inputs[3].value || 0;
    const m2 = inputs[4].value || 0;
    const grace = inputs[5].value || 0;
    const i60 = row.querySelector(".i60").innerText;
    const total = row.querySelector(".total").innerText;
    const final = row.querySelector(".final").innerText;

    data.push([
      row.cells[0].innerText,
      internal,
      a1,
      a2,
      m1,
      m2,
      i60,
      total,
      grace,
      final,
    ]);
  });

  pdf.autoTable({
    head: [
      [
        "Name",
        "Internal",
        "Ass1",
        "Ass2",
        "MCQ1",
        "MCQ2",
        "Internal 60%",
        "Total",
        "Grace Mark",
        "Final",
      ],
    ],
    body: data,
    startY: 90,
    theme: "grid",
    headStyles: { fillColor: [52, 152, 219] },
    styles: { fontSize: 10 },
    margin: { top: 80 },
  });

  pdf.save("Marks_Report.pdf");
}
