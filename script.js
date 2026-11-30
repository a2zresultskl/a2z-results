
const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";


function searchResult(){

    let admission = document.getElementById("admission").value.trim();

    if(admission === ""){
        alert("Please enter Admission Number");
        return;
    }


    fetch(sheetURL)
    .then(response => response.text())
    .then(data => {


        let rows = data.split("\n");
        let results = [];


        rows.forEach((row,index)=>{

            if(index === 0) return;


            let col = row.split(",");


            // Column order:
            // 0 - Sl No
            // 1 - Admission No
            // 2 - Name
            // 3 - Course
            // 4 - Exam Date
            // 5 - Subject
            // 6 - Result


            if(col[1].trim() === admission){

                results.push({

                    slno: col[0],
                    name: col[2],
                    course: col[3],
                    date: col[4],
                    subject: col[5],
                    status: col[6]

                });

            }

        });



        if(results.length === 0){

            document.getElementById("result").innerHTML =
            "<h3>No Result Found</h3>";

            return;

        }



        let output = `

        <h2>A2Z Technical Institute</h2>
        <h3>ISO Examination Results</h3>

        <hr>

        <p><b>Name:</b> ${results[0].name}</p>

        <p><b>Admission Number:</b> ${admission}</p>

        <p><b>Course Name:</b> ${results[0].course}</p>

        <p><b>Exam Date:</b> ${results[0].date}</p>


        <hr>


        <h3>Subject Results</h3>


        <table border="1" width="100%" cellpadding="10">

        <tr>
        <th>Sl No</th>
        <th>Subject</th>
        <th>Status</th>
        </tr>

        `;



        results.forEach(item=>{


            output += `

            <tr>

            <td>${item.slno}</td>

            <td>${item.subject}</td>

            <td>${item.status}</td>

            </tr>

            `;


        });



        output += `

        </table>

        <br>

        <button onclick="window.print()">
        Print Result
        </button>

        `;



        document.getElementById("result").innerHTML = output;


    });


}
