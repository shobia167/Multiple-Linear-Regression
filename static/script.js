const predictBtn = document.getElementById("predictBtn");
const btnText = document.getElementById("btnText");
const btnLoader = document.getElementById("btnLoader");
const resultDiv = document.getElementById("result");
const predictionSpan = document.getElementById("prediction");
const errorDiv = document.getElementById("error");
const errorMsg = document.getElementById("errorMsg");
const inputs = [document.getElementById("tv"), document.getElementById("radio"), document.getElementById("newspaper")];

function predict() {
    const tv = document.getElementById("tv").value;
    const radio = document.getElementById("radio").value;
    const newspaper = document.getElementById("newspaper").value;

    if (!tv || !radio || !newspaper) {
        showError("Please fill all fields");
        return;
    }

    hideError();
    setLoading(true);

    fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            tv: parseFloat(tv),
            radio: parseFloat(radio),
            newspaper: parseFloat(newspaper)
        })
    })
    .then(res => res.json())
    .then(data => {
        setLoading(false);
        resultDiv.classList.remove("hidden");
        resultDiv.style.animation = "none";
        void resultDiv.offsetHeight;
        resultDiv.style.animation = "slideUp 0.5s ease-out";
        predictionSpan.textContent = "\u20B9 " + data.sales.toFixed(2);
    })
    .catch(err => {
        setLoading(false);
        showError("Something went wrong. Please try again.");
    });
}

function setLoading(loading) {
    predictBtn.disabled = loading;
    if (loading) {
        btnText.classList.add("hidden");
        btnLoader.classList.remove("hidden");
    } else {
        btnText.classList.remove("hidden");
        btnLoader.classList.add("hidden");
    }
}

function showError(msg) {
    resultDiv.classList.add("hidden");
    errorMsg.textContent = msg;
    errorDiv.classList.remove("hidden");
    errorDiv.style.animation = "none";
    void errorDiv.offsetHeight;
    errorDiv.style.animation = "slideUp 0.3s ease-out";
}

function hideError() {
    errorDiv.classList.add("hidden");
}

inputs.forEach(input => {
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            predict();
        }
    });
});
