function calcola() {
    let cap = parseFloat(document.getElementById("cap").value);
    let rate = parseFloat(document.getElementById("rate").value);
    let years = parseInt(document.getElementById("years").value);

    if (isNaN(cap) || isNaN(rate) || isNaN(years)) {
        document.getElementById("risultato").innerText = "Inserisci valori validi.";
        return;
    }

    for (let i = 0; i < years; i++) {
        cap += cap * (rate / 100);
    }

    document.getElementById("risultato").innerText =
      "Risultato: " + cap.toFixed(2) + " €";
}

// PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
