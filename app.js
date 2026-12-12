const activityEl = document.getElementById("activity");
const dateEl = document.getElementById("date");
const btn = document.getElementById("btn");
const container = document.getElementById("container");





function createNewBlock() {

    const date = document.createElement('h3');
    date.setAttribute('class', 'h3Date')
    date.innerText = dateEl.value;

    const box = document.createElement('div');
    box.setAttribute('class', `box`);
    box.setAttribute('id', `${date.textContent}`);
    container.appendChild(box);
    box.appendChild(date);

    const list = document.createElement('ul');
    box.appendChild(list);
    
}

function addItem(x, text) {
    const target = document.getElementById(`${x}`);
    const list = target.querySelector("ul");

    const listItem = document.createElement('li');
    listItem.innerText = text;
    list.appendChild(listItem);
}

btn.addEventListener("click", () => {
    const text = activityEl.value;
    if (text == "") {
        alert("Please fill your activity!")
    } else {
        if (!document.getElementById(`${dateEl.value}`)) {
            createNewBlock();
        }
        addItem(dateEl.value, text);
    }

})




