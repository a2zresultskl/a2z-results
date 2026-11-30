const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";


function searchResult(){

let admission = document
.getElementById("admission")
.value
.trim()
.toUpperCase();


if(admission===""){

alert("Enter Admission Number");
return;

}


Papa.parse(sheetURL,{

download:true,

header:true,

skipEmptyLines:true,


complete:function(response){


let rows=response.data;



let result = rows.filter(row=>{


let key = findKey(row,"ADMISSION NO.");

return row[key] &&
row[key].trim().toUpperCase()===admission;


});



if(result.length===0){


document.getElementById("result").innerHTML=

`<div class="result-card">
<h3>No Result Found</h3>
</div>`;


return;

}



let nameKey=findKey(result[0],"NAME");

let courseKey=findKey(result[0],"COURSE");

let dateKey=findKey(result[0],"EXAM DATE");

let subjectKey=findKey(result[0],"SUBJECT");

let resultKey=findKey(result[0],"RESULT");

let admKey=findKey(result[0],"ADMISSION NO.");

let slKey=findKey(result[0],"SL NO.");




let output=`


<div class="result-card" id="downloadArea">


<img src="logo.png" class="result-logo">


<h2>A2Z Technical Institute</h2>

<h3>Examination Result</h3>



<div class="details">


<p><b>Name:</b> ${result[0][nameKey]}</p>

<p><b>Admission No:</b> ${result[0][admKey]}</p>

<p><b>Course:</b> ${result[0][courseKey]}</p>

<p><b>Exam Date:</b> ${result[0][dateKey]}</p>


</div>




<table>


<tr>

<th>SL NO.</th>

<th>SUBJECT</th>

<th>RESULT</th>

</tr>


`;





result.forEach(row=>{


let status=row[resultKey];


let statusClass =

status.toUpperCase()=="PASS"
?
"pass"
:
"fail";



output +=`


<tr>

<td>${row[slKey]}</td>

<td>${row[subjectKey]}</td>

<td class="${statusClass}">
${status}
</td>


</tr>


`;


});




output+=`


</table>


<button class="download-btn" onclick="downloadPDF()">

Download PDF

</button>


</div>


`;




document.getElementById("result").innerHTML=output;



}



});


}







function findKey(object,name){


return Object.keys(object).find(key=>

key.trim().toUpperCase()==name.trim().toUpperCase()

);


}







function downloadPDF(){


let element=document.getElementById("downloadArea");



html2canvas(element,{

scale:2

}).then(canvas=>{



let image=canvas.toDataURL("image/png");



let pdf=new jspdf.jsPDF(

"p",

"mm",

"A4"

);



let width=190;


let height=

canvas.height * width / canvas.width;



pdf.addImage(

image,

"PNG",

10,

10,

width,

height

);



pdf.save("A2Z_Result.pdf");



});


}
