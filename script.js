const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";


function searchResult(){


    let admission = document
    .getElementById("admission")
    .value
    .trim()
    .toUpperCase();



    if(admission === ""){

        alert("Please Enter Admission Number");
        return;

    }



    Papa.parse(sheetURL,{

        download:true,

        header:true,

        skipEmptyLines:true,


        complete:function(result){



            let data = result.data;



            let filtered = data.filter(row=>{


                let admissionKey = getKey(row,"ADMISSION NO.");


                return row[admissionKey] &&

                row[admissionKey]
                .trim()
                .toUpperCase()
                === admission;



            });



            if(filtered.length===0){


                document.getElementById("result").innerHTML=`

                <div class="result-card">

                <h3>No Result Found</h3>

                </div>

                `;


                return;


            }




            let nameKey=getKey(filtered[0],"NAME");

            let courseKey=getKey(filtered[0],"COURSE");

            let dateKey=getKey(filtered[0],"EXAM DATE");

            let admissionKey=getKey(filtered[0],"ADMISSION NO.");

            let subjectKey=getKey(filtered[0],"SUBJECT");

            let resultKey=getKey(filtered[0],"RESULT");

            let slKey=getKey(filtered[0],"SL NO.");






            let html=`


            <div class="result-card" id="downloadArea">


            <img src="logo.png" class="result-logo">


            <h2>A2Z Technical Institute</h2>

            <h3>Examination Result</h3>



            <div class="details">


            <p>
            <b>Name:</b>
            ${filtered[0][nameKey]}
            </p>


            <p>
            <b>Admission No:</b>
            ${filtered[0][admissionKey]}
            </p>


            <p>
            <b>Course:</b>
            ${filtered[0][courseKey]}
            </p>


            <p>
            <b>Exam Date:</b>
            ${filtered[0][dateKey]}
            </p>



            </div>






            <table>


            <tr>

            <th>SL NO</th>

            <th>SUBJECT</th>

            <th>RESULT</th>

            </tr>


            `;







            filtered.forEach(row=>{


                let status=row[resultKey];


                let colorClass =

                status.toUpperCase()=="PASS"

                ?

                "pass"

                :

                "fail";



                html+=`


                <tr>

                <td>${row[slKey]}</td>

                <td>${row[subjectKey]}</td>

                <td class="${colorClass}">
                ${status}
                </td>


                </tr>


                `;



            });






            html+=`


            </table>


            </div>



            <button class="download-btn" onclick="downloadPDF()">

            DOWNLOAD PDF

            </button>


            `;





            document.getElementById("result").innerHTML=html;



        }


    });



}







function getKey(object,name){


    return Object.keys(object).find(key=>


    key.trim()
    .toUpperCase()
    ===
    name.trim()
    .toUpperCase()


    );


}









function downloadPDF(){



    let element=document.getElementById("downloadArea");



    html2canvas(element,{

        scale:2

    })

    .then(canvas=>{



        let imgData = canvas.toDataURL("image/png");



        let pdf = new jspdf.jsPDF(

            "p",

            "mm",

            "a4"

        );



        let width = 190;


        let height =

        canvas.height * width / canvas.width;



        pdf.addImage(

            imgData,

            "PNG",

            10,

            10,

            width,

            height

        );



        pdf.save("A2Z_Result.pdf");



    });



}
