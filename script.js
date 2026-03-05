const GOOGLE_SCRIPT_URL="https://script.google.com/macros/s/AKfycbwioRNO2Wuv8M70U1jAJb-ox7fkuiE0n4r7QuhQouofu8v5VTD9Odnh5txXf-pbGy8/exec";

let solarTable=[
{kw:2,bill:2880},
{kw:3,bill:5820},
{kw:4,bill:9180},
{kw:5,bill:12645},
{kw:6,bill:16110},
{kw:7,bill:19575},
{kw:8,bill:23040},
{kw:9,bill:26505},
{kw:10,bill:29770}
];

function nextStep(){

document.getElementById("step1").classList.add("hidden");
document.getElementById("step2").classList.remove("hidden");

document.getElementById("bar").style.width="50%";

}

function prevStep(){

document.getElementById("step2").classList.add("hidden");
document.getElementById("step1").classList.remove("hidden");

document.getElementById("bar").style.width="20%";

}

function openLead(){

document.getElementById("leadPopup").classList.remove("hidden");

}

function getSolar(bill){

let result=solarTable[0];

for(let i=0;i<solarTable.length;i++){

if(bill<=solarTable[i].bill){

result=solarTable[i];
break;

}

}

return result;

}

function animateValue(id,start,end,duration){

let range=end-start;
let obj=document.getElementById(id);

let startTime=null;

function step(timestamp){

if(!startTime) startTime=timestamp;

let progress=Math.min((timestamp-startTime)/duration,1);

let value=Math.floor(progress*range+start);

obj.innerHTML="₹"+value.toLocaleString();

if(progress<1) requestAnimationFrame(step);

}

requestAnimationFrame(step);

}

function submitLead(){

let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;
let city=document.getElementById("city").value;
let bill=document.getElementById("bill").value;

if(!name || !phone){

alert("Enter details");
return;

}

let result=getSolar(bill);

let yearly=bill*6;

fetch(GOOGLE_SCRIPT_URL,{
method:"POST",
body:JSON.stringify({
name:name,
phone:phone,
city:city,
bill:bill,
solar:result.kw+"KW",
savings:yearly
})
});

calculate();

}

function calculate(){

let bill=parseFloat(document.getElementById("bill").value);

let result=getSolar(bill);

let yearly=bill*6;

let savings25=yearly*25;

let subsidy=result.kw*26000;

let systemCost=result.kw*120000;

let payback=Math.round((systemCost-subsidy)/yearly);

let roof=result.kw*100;

document.getElementById("leadPopup").classList.add("hidden");

document.getElementById("step2").classList.add("hidden");

document.getElementById("result").classList.remove("hidden");

document.getElementById("bar").style.width="100%";

document.getElementById("kw").innerText=result.kw+" kW";

animateValue("save",0,savings25,2000);

document.getElementById("subsidy").innerText="₹"+subsidy;

document.getElementById("payback").innerText=payback+" Years";

document.getElementById("roof").innerText=roof+" sq.ft";

drawChart(yearly);

}

function drawChart(yearly){

let years=[];
let savings=[];

for(let i=1;i<=25;i++){

years.push(i);
savings.push(yearly*i);

}

new Chart(document.getElementById("chart"),{

type:"line",

data:{
labels:years,
datasets:[{
data:savings,
borderColor:"#f4c542",
borderWidth:3
}]
}

});

}

function downloadPDF(){

const { jsPDF } = window.jspdf;

let doc=new jsPDF();

doc.text("Polaris Solar Savings Report",20,20);

doc.text("Recommended System: "+document.getElementById("kw").innerText,20,40);

doc.text("Savings: "+document.getElementById("save").innerText,20,50);

doc.text("Call Polaris: +91 9884098808",20,70);

doc.save("solar-report.pdf");

}