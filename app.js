const activityEl = document.getElementById("activity");
const dateEl = document.getElementById("date");
const btn = document.getElementById("btn");
const container = document.getElementById("container");

let box, date, list, listItem, target



function createNewBlock() {

    date = document.createElement('h3');
    date.setAttribute('class', 'h3Date')
    date.innerText = dateEl.value;



    box = document.createElement('div');
    box.setAttribute('class', `box`);
    box.setAttribute('id', `${date.textContent}`);
    container.appendChild(box);
    box.appendChild(date);

    list = document.createElement('ul');
}

function addItem(x) {
    target = document.getElementById(`${x}`);
    target.appendChild(list);

    listItem = document.createElement('li');
    listItem.innerText = activityEl.value;
    list.appendChild(listItem);
}

btn.addEventListener("click", () => {


    if (document.getElementById(`${dateEl.value}`)) {
        addItem(dateEl.value);
    } else {
        createNewBlock();
        addItem(dateEl.value);
    }

})




