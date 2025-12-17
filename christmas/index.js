/**
 * @type {{mi:string, ki:string, mikor:string, ki1?:string, mikor1?:string}[]}
 */
const arr = [
    {
        mi: "Logisztika",
        ki: "Kovács Máté",
        mikor: "Délelőttös",
        ki1: "Kovács József",
        mikor1: "Délutános"
    },
    {
        mi: "Könyvelés",
        ki: "Szabó Anna",
        mikor: "Éjszakai"
    },
    {
        mi: "Játékfejlesztés",
        ki: "Varga Péter",
        mikor: "Délutános",
        ki1: "Nagy Eszter",
        mikor1: "Éjszakai"
    }
];

// tablazat
const jssection = document.createElement("div");
jssection.id = "jssection";
jssection.classList.add("hide");
document.body.appendChild(jssection);

const table = document.createElement("table");
jssection.appendChild(table);

const thead = document.createElement("thead");
table.appendChild(thead);

const trhead = document.createElement("tr");
thead.appendChild(trhead);

const headerList = ["Osztály", "Manó", "Műszak"];
for (let a of headerList) {
    const th = document.createElement("th");
    th.innerText = a;
    trhead.appendChild(th);
}

const jsTbody = document.createElement("tbody");
table.appendChild(jsTbody);
jsTbody.id = "jsTbody";

initSelect(arr);//dropdown
renderTbody(arr);//tablazat

// form
const jsForm = document.createElement("form");
jssection.appendChild(jsForm);
jsForm.id = "jsform";

jsForm.appendChild(createInput("osztaly", "Osztály"));
jsForm.appendChild(createInput("mano1", "Manó 1"));
jsForm.appendChild(createDropdownList("muszak1", "Műszak 1", ["Délelőttös", "Délutános", "Éjszakai"]));
jsForm.appendChild(createCheckbox("masodikmano", "Két manót veszek fel"));
jsForm.appendChild(createInput("mano2", "Manó 2"));
jsForm.appendChild(createDropdownList("muszak2", "Műszak 2", ["Délelőttös", "Délutános", "Éjszakai"]));

const button = document.createElement("button");
button.type = "submit";
button.innerText = "Hozzáadás";
jsForm.appendChild(button);

const checkbox = jsForm.querySelector("#masodikmano");
initCheckbox(checkbox);

// JS form eventlistener
jsForm.addEventListener("submit", function(e) {
    e.preventDefault();

    /** @type {HTMLFormElement} */
    const form = e.target;

    /** @type {HTMLInputElement} */
    const osztaly = form.querySelector("#osztaly");
    /** @type {HTMLInputElement} */
    const mano1 = form.querySelector("#mano1");
    /** @type {HTMLSelectElement} */
    const muszak1 = form.querySelector("#muszak1");
    /** @type {HTMLInputElement} */
    const mano2 = form.querySelector("#mano2");
    /** @type {HTMLSelectElement} */
    const muszak2 = form.querySelector("#muszak2");

    /** @type {string} */
    const osztalyValue = osztaly.value;
    /** @type {string} */
    const mano1Value = mano1.value;
    /** @type {string} */
    const muszak1Value = muszak1.value;
    /** @type {string} */
    const mano2Value = mano2.value;
    /** @type {string} */
    const muszak2Value = muszak2.value;

    if (!validateFields(osztaly, mano1, muszak1)) {
        return;
    }

    /**
     *  @type {{mi:string, ki:string, mikor:string, ki1?:string, mikor1?:string}} 
    */
    const obj = {
        mi: osztalyValue,
        ki: mano1Value,
        mikor: muszak1Value
    };

    const checkbox = form.querySelector("#masodikmano");
    if (checkbox.checked && mano2Value && muszak2Value) {
        obj.ki1 = mano2Value;
        obj.mikor1 = muszak2Value;
    }

    createNewElement(obj, form, arr);
});

// htmlform event
const htmlform = document.getElementById("htmlform");
htmlform.addEventListener("submit", function(e) {
    e.preventDefault();

    /** @type {HTMLFormElement} */
    const form = e.target;
    
    /** @type {HTMLSelectElement} */
    const manovalaszto = form.querySelector("#manochooser");
    /** @type {HTMLInputElement} */
    const manotevekenyseg = form.querySelector("#manotev1");
    /** @type {HTMLSelectElement} */
    const manotevekenyseg1 = form.querySelector("#manotev2");

    /** @type {string} */
    const manovalasztoertek = manovalaszto.value;
    /** @type {string} */
    const manotevekenysegertek = manotevekenyseg.value;
    /** @type {string} */
    const manotevekenyseg1ertek = manotevekenyseg1.value;

    /**
     *  @type {{ki:string, feladat:string, feladat1?:string}} 
    */
    const obj = {};
    if (!validateFields(manovalaszto, manotevekenyseg, manotevekenyseg1)) {
        return;
    }

    obj.ki = manovalasztoertek;
    obj.feladat = manotevekenysegertek;
    if (manotevekenyseg1ertek !== "") {
        obj.feladat1 = manotevekenyseg1ertek;
    }

    const tbody = document.getElementById("htmltbody");
    const tr = document.createElement("tr");
    tbody.appendChild(tr);

    const td1 = document.createElement("td");
    td1.innerText = obj.ki;
    tr.appendChild(td1);

    const td2 = document.createElement("td");
    td2.innerText = obj.feladat;
    tr.appendChild(td2);

    if (obj.task2) {
        const td3 = document.createElement("td");
        td3.innerText = obj.feladat1;
        tr.appendChild(td3);
    } else {
        td2.colSpan = 2;
    }

    form.reset();
});
/**
 *
 * @param {{mi:string, ki:string, mikor:string, ki1?:string, mikor1?:string}}
 * @param {HTMLFormElement}
 * @param {{mi:string, ki:string, mikor:string, ki1?:string, mikor1?:string}[]}
 */
function createNewElement(obj, form, arr) {
    arr.unshift(obj);
    renderTbody(arr);
    form.reset();
    jssection.classList.remove("hide");
}

/**
 * @param {{mi:string, ki:string, mikor:string, ki1?:string, mikor1?:string}[]} arr 
 */
function renderTbody(arr) {
    const tbody = document.getElementById("jsTbody");
    tbody.innerHTML = "";

    for (let b of arr) {
        const tr = document.createElement("tr");
        tbody.appendChild(tr);

        const td1 = document.createElement("td");
        td1.innerText = b.mi;
        tr.appendChild(td1);

        const td2 = document.createElement("td");
        td2.innerText = b.ki;
        tr.appendChild(td2);

        const td3 = document.createElement("td");
        td3.innerText = b.mikor;
        tr.appendChild(td3);

        if (b.ki1 && b.mikor1) {
            td1.bSpan = 2;
            const tr2 = document.createElement("tr");
            tbody.appendChild(tr2);

            const td4 = document.createElement("td");
            td4.innerText = b.ki1;
            tr2.appendChild(td4);

            const td5 = document.createElement("td");
            td5.innerText = b.mikor1;
            tr2.appendChild(td5);
        }
    }
}


/**
 * @param {HTMLInputElement} checkbox
 */
function initCheckbox(checkbox) {
    checkbox.addEventListener("change", function() {
        const mano2 = document.querySelector("#mano2").parentElement;
        const muszak2 = document.querySelector("#muszak2").parentElement;
        
        if (this.checked) {
            mano2.style.display = "block";
            muszak2.style.display = "block";
        } else {
            mano2.style.display = "none";
            muszak2.style.display = "none";
            document.querySelector("#mano2").value = "";
            document.querySelector("#muszak2").value = "";
        }
    });

    const mano2 = document.querySelector("#mano2").parentElement;
    const muszak2 = document.querySelector("#muszak2").parentElement;
    mano2.style.display = "none";
    muszak2.style.display = "none";
}

/**
 * @param {string} id 
 * @param {string} labelContent 
 * @returns {HTMLDivElement}
 */
function createInput(id, labelContent) {
    const div = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.innerText = labelContent;
    div.appendChild(label);

    const input = document.createElement("input");
    input.id = id;
    input.type = "text";
    div.appendChild(input);

    const error = document.createElement("span");
    error.classList.add("error");
    div.appendChild(error);
    return div;
}

/**
 * @param {string} id 
 * @param {string} labelContent 
 * @returns {HTMLDivElement}
 */
function createCheckbox(id, labelContent) {
    const div = document.createElement("div");
    const input = document.createElement("input");
    input.id = id;
    input.type = "checkbox";
    div.appendChild(input);

    const label = document.createElement("label");
    label.htmlFor = id;
    label.innerText = labelContent;
    div.appendChild(label);
    return div;
}

/**
 * @param {string} id 
 * @param {string} labelContent 
 * @param {string[]} options 
 * @returns {HTMLDivElement}
 */
function createDropdownList(id, labelContent, options) {
    const div = document.createElement("div");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.innerText = labelContent;
    div.appendChild(label);

    const dropdownList = document.createElement("select");
    dropdownList.id = id;
    div.appendChild(dropdownList);

    const error = document.createElement("span");
    error.classList.add("error");
    div.appendChild(error);

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.innerText = "Válassz műszakot!";
    dropdownList.appendChild(defaultOption);

    for (let c of options) {
        const opcio = document.createElement("option");
        opcio.value = c;
        opcio.innerText = c;
        dropdownList.appendChild(opcio);
    }
    return div;
}

/**
 * @param  {HTMLInputElement} inputs 
 * @returns {boolean}
 */
function validateFields(...inputs) {
    let valid = true;
    
    for (const input of inputs) {
        const div = input.parentElement;
        const error = div.querySelector(".error");
        if (error) error.innerText = "";
        
        if (input.value.trim() === "") {
            if (error) error.innerText = "Mező kitöltése kötelező!";
            valid = false;
        }
    }
    return valid;
}
