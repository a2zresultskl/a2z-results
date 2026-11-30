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



complete:function(data){



let rows=data.data;



let result=rows.filter(row=>{


let adm = Object.keys(row).find(key=>

key.trim().toUpperCase()=="ADMISSION NO."

);



return row[adm]
.trim()
.toUpperCase()
===admission;


});





if(result.length===0){


document.getElementById("result").innerHTML=

"<h3>No Result Found</h3>";


return;


}




let nameKey=getKey(result[0],"NAME");

let courseKey=getKey(result[0],"COURSE");

let dateKey=getKey(result[0],"EXAM DATE");

let subKey=getKey(result[0],"SUBJECT");

let resKey=getKey(result[0],"RESULT");

let admKey=getKey(result[0],"ADMISSION NO.");




let html=`



<div class="result-card" id="downloadArea">


<img src="logo.png" class="logo">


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


let slKey=getKey(row,"SL NO.");



let status=row[resKey];



let cls=status.toUpperCase()=="PASS"
?"pass"
:"fail";



html+=`


<tr>

<td>${row[slKey]}</td>

<td>${row[subKey]}</td>

<td class="${cls}">${status}</td>


</tr>



`;



});




html+=`

</table>


</div>



<button class="download-btn" onclick="downloadPDF()">

Download PDF

</button>



`;




document.getElementById("result").innerHTML=html;



}



});



}







function getKey(obj,name){


return Object.keys(obj).find(key=>


key.trim().toUpperCase()==name.toUpperCase()


);


}








function downloadPDF(){



let element=document.getElementById("downloadArea");



let pdf = new jspdf.jsPDF();



pdf.html(element,{

callback:function(doc){


doc.save("A2Z_Result.pdf");


},


x:10,

y:10,

width:180


});



}
