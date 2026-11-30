const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";


function searchResult(){

    let admission = document.getElementById("admission").value.trim();


    if(admission === ""){

        alert("Enter Admission Number");
        return;

    }


    fetch(sheetURL)

    .then(response => response.text())

    .then(data => {


        let rows = data.split(/\r?\n/);

        let result = [];



        rows.forEach((row,index)=>{


            if(index === 0) return;


            let col = row.split(",");



            if(col.length >= 7 && col[1].trim() === admission){


                result.push({

                    slno: col[0],
                    name: col[2],
                    course: col[3],
                    date: col[4],
                    subject: col[5],
                    status: col[6]

                });


            }


        });



        if(result.length === 0){


            document.getElementById("result").innerHTML =

            "<h3>No Result Found</h3>";


            return;

        }




        let output = `


        <div id="downloadArea">


        <img src="logo.png" width="90">


        <h2>A2Z Technical Institute</h2>

        <h3>ISO Examination Result</h3>


        <hr>


        <p><b>Name:</b> ${result[0].name}</p>

        <p><b>Admission Number:</b> ${admission}</p>

        <p><b>Course:</b> ${result[0].course}</p>

        <p><b>Exam Date:</b> ${result[0].date}</p>



        <table border="1" width="100%" cellspacing="0">


        <tr>

        <th>Sl No</th>

        <th>Subject</th>

        <th>Result</th>

        </tr>


        `;



        result.forEach(item=>{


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


        </div>


        `;



        document.getElementById("result").innerHTML = output;



    })

    .catch(error=>{

        console.log(error);

        alert("Unable to load result");

    });



}
