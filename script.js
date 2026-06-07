let groceries = ["apple", "orange", "pear"]

for (i = 0; i <= groceries.length; i++) {
    document.getElementById("list").innerHTML += groceries[i] + "<br><br>"
}