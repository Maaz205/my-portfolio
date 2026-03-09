var sidemenu = document.getElementById('sidemenu')
function openmenu(){
    sidemenu.style.right = "0";
}

function closemenu(){
    sidemenu.style.right = "-200px";
}


var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname, event) {
    for (let tablink of tablinks) {
        tablink.classList.remove("active-link");
    }
    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}
const scriptURL = "https://script.google.com/macros/s/AKfycbydmXhNgHp2grO-NH4DhNqIdW5rHhKzFyFgpZHoTk0OD7J-KW_7k-mbGkopb4N0d-pp9g/exec";
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msg");

form.addEventListener("submit", e => {
  e.preventDefault();

  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
    mode: "no-cors"
  });

  msg.innerHTML = "Message sent successfully";

  setTimeout(() => {
    msg.innerHTML = "";
  }, 5000);

  form.reset();
});