const a = document.getElementById('ip1');
const b = document.getElementById('ip2');
const result = document.getElementById('res');


function add()
{
 const sum=Number(a.value) + Number(b.value);
 result.textContent = "Result is "+ sum;
}

function sub()
{
   const sub =Number(a.value) - Number(b.value);
 result.textContent = "Result is "+ sub;
}

function mul()
{
 const mul =Number(a.value) * Number(b.value);
 result.textContent = "Result is "+ mul;
}

function div()
{
 const div =Number(a.value) / Number(b.value);
 result.textContent = "Result is "+ div;
}

function quo()
{
 const quo =Number(a.value) % Number(b.value);
 result.textContent = "Result is "+ quo;
}

function c()
{
    a.value = "";
    b.value = "";
    result.textContent= "Result";
}