/**
 * @typedef {{mi:string,ki:string,mikor:string,ki1?:string,mikor1?:string}[]}
 */
const arr = [
    {
        mi:"Logisztika",
        ki:"Kovács Máté",
        mikor:"Délelöttös",
        ki1:"Kovács József",
        mikor1:"Délutános"
    },
    {
        mi:"Könyvelés",
        ki:"Szabó Anna",
        mikor:"Éjszakai"
    },
    {
        mi:"Játékfejlesztés",
        ki:"Varga Péter",
        mikor:"Délutános",
        ki1:"Nagy Eszter",
        mikor1:"Éjszakai"
    }
];
/**
 * @type {{id:string,label:string}[]}
 */
const tomb3000 = [
    { 
        id: "osztaly",
        label: "Osztály"
    },
    {
        id: "mano1",
        label: "Manó 1"
    },
    { 
        id: "muszak1",
        label: "Manó 1 műszak"
    },
    { 
        id: "masodikmano",
        label: "Két manót veszek fel",
    },
    { 
        id: "mano2",
        label: "Manó 2"
    },
    { 
        id: "muszak2",
        label: "Manó 2 műszak"
    }
]
//tabla
const div1 = document.createElement("div");
div1.id = "jssection";
document.body.appendChild(div1);

const table = document.createElement("table");
div1.appendChild(table);
div1.classList.add("hide");

const thead = document.createElement("thead");
table.appendChild(thead);

const tr = document.createElement("tr");
thead.appendChild(tr);

const theadtext =["Osztály","Manó","Műszak"]
for (let a of theadtext) {
    const th = document.createElement("th");
    th.innerText = a;
    tr.appendChild(th);
} 
   

const tbody = document.createElement("tbody");
tbody.id = "jstbody";
table.appendChild(tbody);

for (const a of arr) {
    const tr1 = document.createElement("tr")
    tbody.appendChild(tr1)
    
    const td = document.createElement("td")
    td.innerText=a.mi;
    tr1.appendChild(td)
    
    const td1 = document.createElement("td")
    td1.innerText=a.ki;
    tr1.appendChild(td1)
    
    const td2 = document.createElement("td")
    td2.innerText=a.mikor;
    tr1.appendChild(td2)

}

//form
const form = document.createElement("form");
form.id = "jsform";
div1.appendChild(form);

/**
 * 
 * @param {HTMLFormElement} form 
 * @param {string} id 
 * @param {string} labelContent 
 */
function createFormElement(form,id,labelContent) {
    const div2 = document.createElement("div");
    form.appendChild(div2)

    const span = document.createElement("span")
    span.classList.add("error")
    div2.appendChild(span)

    const label = document.createElement("label")
    div2.appendChild(label)
    label.htmlFor = id
    label.innerText = labelContent

    const input = document.createElement("input")
    div2.appendChild(input)
    input.id = id
    input.name = id
}

