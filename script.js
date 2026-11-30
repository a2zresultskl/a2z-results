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


        let rows = data.split("\n");

        let results = [];



        rows.forEach((row,index)=>{


            if(index === 0) return;


            let col = row.split(",");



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


        <div id="downloadArea">


        <img src="logo.png" width="90">


        <h2>A2Z Technical Institute</h2>

        <h3>ISO Examination Result</h3>


        <hr>


        <p><b>Name:</b> ${results[0].name}</p>

        <p><b>Admission Number:</b> ${admission}</p>

        <p><b>Course:</b> ${results[0].course}</p>

        <p><b>Exam Date:</b> ${results[0].date}</p>



        <br>


        <table border="1" width="100%" cellspacing="0">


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



    if(!element){

        alert("Result not found");
        return;

    }



    let copy = element.cloneNode(true);



    copy.style.background = "#ffffff";
    copy.style.color = "#000000";
    copy.style.width = "700px";
    copy.style.padding = "30px";
    copy.style.display = "block";



    let temp = document.createElement("div");

    temp.appendChild(copy);

    document.body.appendChild(temp);



    let options = {


        margin:10,


        filename:"A2Z_Exam_Result.pdf",


        image:{

            type:"jpeg",

            quality:1

        },


        html2canvas:{

            scale:2,

            backgroundColor:"#ffffff",

            useCORS:true

        },


        jsPDF:{

            unit:"mm",

            format:"a4",

            orientation:"portrait"

        }


    };



    html2pdf()

    .set(options)

    .from(copy)

    .save()

    .then(()=>{

        document.body.removeChild(temp);

    });



}
