const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";


function searchResult(){

    let admission = document.getElementById("admission").value.trim();


    if(admission==""){
        alert("Enter Admission Number");
        return;
    }


    fetch(sheetURL)

    .then(response => response.text())

    .then(data => {


        let rows = data.split("\n");

        let results = [];


        rows.forEach((row,index)=>{


            if(index==0) return;


            let col = row.split(",");


            if(col[1].trim()==admission){


                results.push({

                    slno:col[0],
                    name:col[2],
                    course:col[3],
                    date:col[4],
                    subject:col[5],
                    status:col[6]

                });


            }


        });



        if(results.length==0){

            document.getElementById("result").innerHTML =
            "<h3>No Result Found</h3>";

            return;

        }



        let output = `


        <div id="downloadArea">


        <img src="logo.png" width="80">


        <h2>A2Z Technical Institute</h2>

        <h3>ISO Examination Result</h3>


        <hr>


        <p><b>Name:</b> ${results[0].name}</p>

        <p><b>Admission Number:</b> ${admission}</p>

        <p><b>Course:</b> ${results[0].course}</p>

        <p><b>Exam Date:</b> ${results[0].date}</p>


        <br>


        <table width="100%" border="1">


        <tr>

        <th>Sl No</th>
        <th>Subject</th>
        <th>Result</th>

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


        </div>


        <br>


        <button onclick="downloadResult()">

        Download Result

        </button>


        `;



        document.getElementById("result").innerHTML = output;


    });


}







function downloadResult(){


    let element = document.getElementById("downloadArea");


    if(element == null){

        alert("Result not available");
        return;

    }


    let htmlContent = `

    <!DOCTYPE html>

    <html>

    <head>

    <title>A2Z Result</title>


    <style>

    body{

        font-family:Arial;
        padding:30px;
        text-align:center;

    }


    img{

        width:80px;

    }


    table{

        width:100%;
        border-collapse:collapse;

    }


    th{

        background:#d71920;
        color:white;

    }


    th,td{

        border:1px solid black;
        padding:10px;

    }


    </style>


    </head>


    <body>


    ${element.innerHTML}


    </body>


    </html>

    `;



    let blob = new Blob(
        [htmlContent],
        {type:"text/html"}
    );


    let link = document.createElement("a");


    link.href = URL.createObjectURL(blob);


    link.download = "A2Z_Result.html";


    document.body.appendChild(link);


    link.click();


    document.body.removeChild(link);


}
