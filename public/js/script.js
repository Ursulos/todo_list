let tasks = [];

const text = document.getElementById("text");
const category = document.getElementById("category");
const date = document.getElementById("date");
const list = document.getElementById("list");
const addBtn = document.getElementById("add");

function isLate(task) {
    if (!task.date) return false;
    return new Date(task.date) < new Date() && !task.done;
}

function render() {
    list.innerHTML = "";

    tasks.forEach((t, i) => {
        const li = document.createElement("li");

        const top = document.createElement("div");
        top.className = "top";

        const span = document.createElement("span");
        span.textContent = t.text;
        span.className = "text" + (t.done ? " done" : "");

        span.onclick = () => {
            tasks[i].done = !tasks[i].done;
            render();
        };

        const del = document.createElement("button");
        del.textContent = "✕";
        del.className = "delete";

        del.onclick = () => {
            tasks.splice(i, 1);
            render();
        };

        const badge = document.createElement("span");
        badge.textContent = t.category;
        badge.className = "badge " + t.category;

        top.appendChild(span);
        top.appendChild(badge);
        top.appendChild(del);

        const meta = document.createElement("div");
        meta.className = "meta";

        let dateText = t.date ? `📅 ${t.date}` : "Pas de date";

        if (isLate(t)) {
            dateText += " 🔴 En retard";
            meta.classList.add("late");
        }

        meta.textContent = dateText;

        li.appendChild(top);
        li.appendChild(meta);

        list.appendChild(li);
    });
}

addBtn.onclick = () => {
    if (!text.value.trim()) return;

    tasks.push({
        text: text.value,
        category: category.value,
        date: date.value,
        done: false
    });

    text.value = "";
    date.value = "";

    render();
};

render();