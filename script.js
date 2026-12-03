const input = document.getElementById("input")
const btn = document.getElementById("btn")
const list = document.getElemenntById("list")

btn.addEventListener("click", function () {
    const li = document.createElement("li")
    const del = document.createElement("button")
    del.textContent = "Delete";
    li.textContent = input.value
    del.addEventListener("click", function () {
        li.remove()
    })
    li.appendChild(del)
    list.appendChild(li);
    input.value = ""
})