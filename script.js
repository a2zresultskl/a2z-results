const sheetURL = "YOUR_GOOGLE_SHEET_CSV_LINK";


function searchResult(){

let admission = document.getElementById("admission").value.trim();

if(admission==""){
alert("Enter Admission Number");
return;
}


fetch(sheetURL)

.then(res=>res.text())

.then(data=>{


let rows=data.split("\n");

let result=[];


rows.forEach((row,index)=>{

if(index==0) return;

let col=row.split(",");


if(col[1].trim()==admission){

result.push({

slno:col[0],
name:col[2],
course:col[3],
date:col[4],
subject:col[5],
status:col[6]

});

}

});



if(result.length==0){

document.getElementById("result").innerHTML="No Result Found";

return;

}



let html=`

<div id="downloadArea">

<h2>A2Z Technical Institute</h2>

<h3>ISO Examination Result</h3>

<p><b>Name:</b> ${result[0].name}</p>

<p><b>Admission No:</b> ${admission}</p>

<p><b>Course:</b> ${result[0].course}</p>

<p><b>Date:</b> ${result[0].date}</p>


<table border="1" width="100%">

<tr>

<th>Sl No</th>
<th>Subject</th>
<th>Result</th>

</tr>

`;


result.forEach(r=>{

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


<br>

<button onclick="downloadResult()">

Download Result

</button>

`;


document.getElementById("result").innerHTML=html;


});


}





function downloadResult(){


let element=document.getElementById("downloadArea");


if(!element){

alert("No result");

return;

}



html2pdf()

.from(element)

.set({

filename:"A2Z_Result.pdf",

margin:10,

html2canvas:{

scale:2

},

jsPDF:{

format:"a4",

orientation:"portrait"

}

})

.save();



}
