function verifyStudent() {
    const idInput = document.getElementById('identifier');
    const id = idInput.value.trim();
    const resultBox = document.getElementById('result');

    if (!id) return alert('Please enter a valid Email or ID');

    showSpinner(true);

     
    setTimeout(() => {
        const student = {
            name: "Shristy",
            email: "shristy712@gmail.com",
            mobile: "7643046629",
            domain: "Web Development",
            college: "Institute of Technical Education and Research (ITER), SOA",
            start: "2025-07-24T18:30:00.000Z",
            duration: "1 Month",
            photo: "photo.png",
            assignments: [true, true, false, false],
            certificate: "#",
            offerLetter: "#"
        };

        const html = `
      <div class="card">
        <img src="${student.photo}" alt="Photo" class="profile-pic"/>
        <h3>${student.name}</h3>
        <p><b>Email:</b> ${student.email}</p>
        <p><b>Mobile:</b> ${student.mobile}</p>
        <p><b>Domain:</b> ${student.domain}</p>
        <p><b>College:</b> ${student.college}</p>
        <p><b>Start Date:</b> ${student.start}</p>
        <p><b>Duration:</b> ${student.duration}</p>
        <p><b>AICTE Student ID:</b> STU6839f657a17151748629079</p>
        <a href="${student.offerLetter}" target="_blank">View Offer Letter</a>
        <h4>Assignment Status</h4>
        <div class="assignment-status">
          ${student.assignments.map((done, i) =>
            `<span class="a-status">A${i + 1}: ${done ? '✅' : '❌'}</span>`).join('')}
        </div>
        <p><b>Status:</b> ${student.assignments.every(a => a) ? 'Completed' : 'Not Completed'}</p>
        <p><b>Remarks:</b> N/A</p>
      </div>
    `;

        resultBox.innerHTML = html;
        showSpinner(false);
        showToast('✅ Student data loaded.');
    }, 1200);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.className = 'toast show';
    setTimeout(() => toast.className = 'toast', 3000);
}

function showSpinner(show) {
    document.querySelector('.spinner').style.display = show ? 'block' : 'none';
}
