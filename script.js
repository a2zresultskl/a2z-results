const sheetURL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vRvlrpdF5_nI0geq4NVaSRIExN63Ic_y1PBU7iHrDXXzELi6_S8YhrUK9u_PpKi_4MP28UMV8gcv8Bv/pub?output=csv";



function searchResult(){


let admission=document.getElementById("admission").value.trim();


if(admission==""){

alert("Enter Admission Number");
return;

}



fetch(sheetURL)

.then(res=>res.text())

.then(data=>{


let rows=data.split("\n");

let results=[];



rows.forEach((row,index)=>{


if(index==0)return;


let col=row.split(",");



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

document.getElementById("result").innerHTML=

"<h3>No Result Found</h3>";

return;

}




let html=`


<div id="downloadArea">


<img src="logo.png" width="80">


<h2>A2Z Technical Institute</h2>

<h3>ISO Examination Result</h3>


<hr>


<p><b>Name:</b>${results[0].name}</p>

<p><b>Admission No:</b>${admission}</p>

<p><b>Course:</b>${results[0].course}</p>

<p><b>Exam Date:</b>${results[0].date}</p>


<table>


<tr>

<th>Sl No</th>
<th>Subject</th>
<th>Result</th>

</tr>



`;



results.forEach(r=>{


html+=`

<tr>

<td>${r.slno}</td>

<td>${r.subject}</td>

<td>${r.status}</td>

</tr>


`;


});



html+=`

</table>


</div>



<button onclick="downloadResult()">

Download Result

</button>


`;



document.getElementById("result").innerHTML=html;



});


}




function downloadResult(){


let element=document.getElementById("downloadArea");



html2pdf()

.set({

margin:10,

filename:"A2Z_Result.pdf",

html2canvas:{
scale:2
},

jsPDF:{
format:"a4"
}

})

.from(element)

.save();



}
