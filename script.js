function searchResult() {

    let admissionNo = document.getElementById("admission").value;

    if(admissionNo === "") {
        alert("Please enter Admission Number");
        return;
    }

    // Temporary demo result
    // Later Google Sheet connection add ചെയ്യും

    document.getElementById("result").innerHTML = `

    <h2>A2Z Technical Institute</h2>
    <h3>ISO Examination Result</h3>

    <hr>

    <p><b>Name:</b> Rahul K</p>
    <p><b>Admission Number:</b> ${admissionNo}</p>
    <p><b>Course Name:</b> PDAME</p>
    <p><b>Exam Date:</b> 15-12-2026</p>

    <hr>

    <h3>Subject Results</h3>

    <table border="1" width="100%">
    <tr>
    <th>Subject</th>
    <th>Status</th>
    </tr>

    <tr>
    <td>Hydraulics</td>
    <td>PASS</td>
    </tr>

    <tr>
    <td>Engine System</td>
    <td>PASS</td>
    </tr>

    <tr>
    <td>Transmission</td>
    <td>FAIL</td>
    </tr>

    </table>

    <br>

    <button onclick="window.print()">
    Print Result
    </button>

    `;

}
