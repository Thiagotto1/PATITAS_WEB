const tipoMascota = document.getElementById("tipoMascota");
const raza = document.getElementById("raza");

const razas = {
    perro: ["Labrador", "Pitbull", "Chihuahua", "Poodle", "Bulldog"],
    gato: ["Siames", "Persa", "Maine Coon", "Bengalí", "Sphynx"],
    otro: ["Desconocida", "Otra especie"],
};

tipoMascota.addEventListener("change", () => {
    const tipo = tipoMascota.value;
    raza.innerHTML = "";

    if (tipo && razas[tipo]) {
    raza.innerHTML = "<option value=''>Seleccione...</option>";
    razas[tipo].forEach((r) => {
        const option = document.createElement("option");
        option.value = r.toLowerCase();
        option.textContent = r;
        raza.appendChild(option);
    });
    } else {
        raza.innerHTML = "<option value=''>Seleccione tipo primero</option>";
    }
});
