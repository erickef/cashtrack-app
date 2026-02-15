function save() {
    const date = document.getElementById("date").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    alert(`Guardado: ${date} - ${amount} - ${category}`);
}