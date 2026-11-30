const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";

function searchResult() {

    const admission = document.getElementById("admission").value.trim().toUpperCase();

    Papa.parse(sheetURL, {
        download: true,
        header: true,
        skipEmptyLines: true,

        complete: function(results) {

            const data = results.data;

            const filtered = data.filter(row =>
                (row["ADMISSION NO."] || "").trim().toUpperCase() === admission
            );

            if (filtered.length === 0) {
                document.getElementById("result").innerHTML = "<h3>No Result Found</h3>";
                return;
            }

            let html = `
            <div id="downloadArea">
                <img src="logo.png" width="90">
                <h2>A2Z Technical Institute</h2>
                <h3>ISO Examination Result</h3>

                <p><b>Name:</b> ${filtered[0]["NAME"]}</p>
                <p><b>Admission No:</b> ${filtered[0]["ADMISSION NO."]}</p>
                <p><b>Course:</b> ${filtered[0]["COURSE "]}</p>
                <p><b>Exam Date:</b> ${filtered[0]["EXAM DATE "]}</p>

                <table border="1" width="100%">
                    <tr>
                        <th>SL NO.</th>
                        <th>SUBJECT</th>
                        <th>RESULT</th>
                    </tr>
            `;

            filtered.forEach(row => {

                html += `
                <tr>
                    <td>${row["SL NO."]}</td>
                    <td>${row["SUBJECT"]}</td>
                    <td>${row["RESULT"]}</td>
                </tr>
                `;

            });

            html += `</table></div>`;

            document.getElementById("result").innerHTML = html;

        }

    });

}
