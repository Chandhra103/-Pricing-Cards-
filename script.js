
function changePrice(type, button) {

    document.querySelectorAll(".billing button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    if (type === "monthly") {
        document.getElementById("basic").innerHTML =
            '₹199 <small>/ month</small>';

        document.getElementById("pro").innerHTML =
            '₹499 <small>/ month</small>';

        document.getElementById("premium").innerHTML =
            '₹999 <small>/ month</small>';
    } else {
        document.getElementById("basic").innerHTML =
            '₹1999 <small>/ year</small>';

        document.getElementById("pro").innerHTML =
            '₹4999 <small>/ year</small>';

        document.getElementById("premium").innerHTML =
            '₹9999 <small>/ year</small>';
    }
}

function selectPlan(plan) {
    alert("You selected the " + plan + " plan!");
}
