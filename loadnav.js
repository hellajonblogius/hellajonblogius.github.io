fetch("/nav.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("nav").innerHTML = data;
    });

fetch("/back.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("back").innerHTML = data;
    });