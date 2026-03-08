// NUMBER CONVERTER

function convertNumber(){

let num=document.getElementById("numberInput").value
let base=parseInt(document.getElementById("fromBase").value)

let decimal=parseInt(num,base)

let result=
"Binary: "+decimal.toString(2)+"<br>"+
"Decimal: "+decimal+"<br>"+
"Hex: "+decimal.toString(16).toUpperCase()

document.getElementById("convertResult").innerHTML=result

}


// TRUTH TABLE

function generateTruth(){

let vars=document.getElementById("variables").value.split(",")

let expr=document.getElementById("expression").value

let rows=Math.pow(2,vars.length)

let html="<table><tr>"

vars.forEach(v=>html+="<th>"+v+"</th>")

html+="<th>Result</th></tr>"

for(let i=0;i<rows;i++){

let values={}

html+="<tr>"

vars.forEach((v,index)=>{

let val=(i>> (vars.length-index-1)) &1

values[v.trim()]=val

html+="<td>"+val+"</td>"

})

let evalExpr=expr

vars.forEach(v=>{

evalExpr=evalExpr.replaceAll(v.trim(),values[v.trim()])

})

let result=eval(evalExpr)?1:0

html+="<td>"+result+"</td></tr>"

}

html+="</table>"

document.getElementById("truthTable").innerHTML=html

}


// SIMPLE KMAP SOLVER

function solveKmap(){

let vars=parseInt(document.getElementById("kvars").value)

let minterms=document.getElementById("minterms").value
.split(",")
.map(x=>parseInt(x.trim()))

let result="Simplified expression (basic): "

minterms.forEach(m=>{

let bin=m.toString(2).padStart(vars,"0")

let term=""

for(let i=0;i<vars;i++){

let v=String.fromCharCode(65+i)

term+=bin[i]==1?v:v+"'"

}

result+=term+" + "

})

document.getElementById("kmapResult").innerText=result.slice(0,-3)

}
