const productos = {
    flauta_azure: {
        precio: 1500,
        imagen: "azure.jpg"
    },
    cadena_roja: {
        precio: 1800,
        imagen: "red chain.jpg"
    },
    piedra_luna: {
        precio: 1200,
        imagen: "monstone pendant.jpg"
    },
    chip_localizador: {
        precio: 1600,
        imagen: "locator chip.jpg"
    },
    dna: {
        precio: 2500,
        imagen: "dna.jpg"
    },
    clonador: {
        precio: 3000,
        imagen: "cloning.jpg"
    },
    sky_core: {
        precio: 4000,
        imagen: "sky core.jpg"
    },
    Ensueño: {
        precio: 3500,
        imagen: "catcher.jpg"
    },
    armadura_rocket: {
        precio: 2800,
        imagen: "armadura.jpg"
    },
    nucleo_zygarde: {
        precio: 6000,
        imagen: "nucleo de zygarde.jpg"
    },
    botella_prision: {
        precio: 4200,
        imagen: "prison bottle.png"
    },
    crital: {
        precio: 7500,
        imagen: "cristal.webp"
    },
    cadena_roja_rota: {
        precio: 3000,
        imagen: "cadena rota.webp"
    },
    silver: {
        precio: 2500,
        imagen: "silver.jpg"
    },
    raibow: {
        precio: 4500,
        imagen: "silver.jpg"
    },
    relic: {
        precio: 3200,
        imagen: "relic.jpg"
    },
    meteorito: {
        precio: 12000,
        imagen: "meteorito.jpg"
    },
    corrupto: {
        precio: 18000,
        imagen: "corrupto.jpg"
    },
    corazon: {
        precio: 15000,
        imagen: "corazon.png"
    },
    caramelo: {
        precio: 9000,
        imagen: "caramelo.jpg"
    }
};
const nombreInput = document.getElementById("nombre");
const precioInput = document.getElementById("precio");
const imagenProducto = document.getElementById("imagenProducto");

nombreInput.addEventListener("input", () => {

    const nombre = nombreInput.value.toLowerCase().trim();

    if (productos[nombre]) {

        precioInput.value = productos[nombre].precio;
        imagenProducto.src = productos[nombre].imagen;
        imagenProducto.style.display = "block";

    } else {

        precioInput.value = "";
        imagenProducto.src = "";
        imagenProducto.style.display = "none";

    }

});

const btnAgregar = document.getElementById("btnAgregar");
const tablaBody = document.querySelector("#tabla tbody");
const totalGeneral = document.getElementById("totalGeneral");

btnAgregar.addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value;
  const cantidad = parseInt(document.getElementById("cantidad").value);
  const precio = parseFloat(document.getElementById("precio").value);

  if (!nombre || isNaN(cantidad) || isNaN(precio)) {
    alert("Por favor complete todos los campos.");
    return;
  }

  agregarProducto(nombre, cantidad, precio);
  limpiar();
});

function agregarProducto(nombre, cantidad, precio) {
  const tr = document.createElement("tr");

  tr.innerHTML = `
            <td>${nombre}</td>

            <td>
                <button class="menos">–</button>
                <span class="cant">${cantidad}</span>
                <button class="mas">+</button>
            </td>

            <td>
                $<span class="precio">${precio}</span>
                <button class="editarPrecio">✏️</button>
            </td>

            <td>$<span class="total">${(cantidad * precio).toFixed(
              2
            )}</span></td>

            <td><button class="eliminar">🗑️</button></td>
        `;

  tablaBody.appendChild(tr);
  recalcularTotal();
}

function limpiar() {
  document.getElementById("nombre").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
}

tablaBody.addEventListener("click", function (e) {
  const fila = e.target.closest("tr");

  if (e.target.classList.contains("mas")) {
    let cant = fila.querySelector(".cant");
    cant.textContent = parseInt(cant.textContent) + 1;
  }

  if (e.target.classList.contains("menos")) {
    let cant = fila.querySelector(".cant");
    let actual = parseInt(cant.textContent);
    if (actual > 0) cant.textContent = actual - 1;
  }

  if (e.target.classList.contains("editarPrecio")) {
    let precioSpan = fila.querySelector(".precio");
    const nuevo = prompt("Nuevo precio:", precioSpan.textContent);
    if (nuevo !== null && !isNaN(parseFloat(nuevo))) {
      precioSpan.textContent = parseFloat(nuevo);
    }
  }

  if (e.target.classList.contains("eliminar")) {
    fila.remove();
  }

  actualizarFila(fila);
  recalcularTotal();
});

function actualizarFila(fila) {
  const cant = parseInt(fila.querySelector(".cant").textContent);
  const precio = parseFloat(fila.querySelector(".precio").textContent);

  const total = fila.querySelector(".total");
  total.textContent = (cant * precio).toFixed(2);

  if (cant === 0) {
    fila.classList.add("low-stock");
  } else {
    fila.classList.remove("low-stock");
  }
}

function recalcularTotal() {
  let suma = 0;

  const totales = document.querySelectorAll("#tabla tbody .total");

  totales.forEach((t) => {
    const valor = parseFloat(t.textContent);
    if (!isNaN(valor)) {
      suma += valor;
    }
  });

  totalGeneral.textContent = "Total general: $" + suma.toFixed(2);
}