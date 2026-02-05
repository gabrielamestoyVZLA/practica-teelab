const productosJSON = `[
  {
    "id": "TSH01",
    "nombre": "MACACARENA",
    "descripcion": "Quan balles sense vergonya i el ritme et domina.",
    "precioBase": 19.95,
    "tallas": ["S", "M", "L", "XL"],
    "colores": ["blanco", "negro", "mostaza"],
    "imagenes": {
      "blanco": "img/MACACARENA.png",
      "negro": "img/MACACARENA_BLACK.png",
      "mostaza": "img/MACACARENA.png"
    },
    "tags": ["nuevo"]
  },
  {
    "id": "TSH02",
    "nombre": "NINETIES MODE",
    "descripcion": "Un homenatge pixelat als anys 90.",
    "precioBase": 21.50,
    "tallas": ["S", "M", "L", "XL", "XXL"],
    "colores": ["gris", "negro"],
    "imagenes": {
      "gris": "img/NINETIES.png",
      "negro": "img/NINETIES_BLACK.png"
    },
    "tags": ["retro"]
  },
  {
    "id": "TSH03",
    "nombre": "RESERVOIR INVADERS",
    "descripcion": "Quan Tarantino coneix els videojocs clàssics.",
    "precioBase": 22.90,
    "tallas": ["M", "L", "XL"],
    "colores": ["azul", "negro"],
    "imagenes": {
      "azul": "img/RESERVOIR.png",
      "negro": "img/RESERVOIR_BLACK.png"
    },
    "tags": ["edicion-especial"]
  },
  {
    "id": "TSH04",
    "nombre": "VITRUVIAN CODE",
    "descripcion": "Art, codi i proporció perfecta.",
    "precioBase": 24.00,
    "tallas": ["S", "M", "L", "XL"],
    "colores": ["blanco", "negro"],
    "imagenes": {
      "blanco": "img/VITRUVIAN.png",
      "negro": "img/VITRUVIAN_BLACK.png"
    },
    "tags": ["premium"]
  }
]
`;


let productos = JSON.parse(productosJSON);

// MAIN
function init() {
  muestraProductos(productos);
}

function muestraProductos(lista) {
  const contenedor = document.getElementById("contenedor");

  lista.forEach(producto => {
    const cajita = crearArticle(producto);
    contenedor.appendChild(cajita);
  });
}

//Crea la tarjeta completa (article)
function crearArticle(infoProducto) {
  const article = document.createElement("article");

  //Imagen
  let img = document.createElement("img");
  img.src = infoProducto.imagenes[infoProducto.colores[0]];
  article.appendChild(img);

  //Título
  const titulo = document.createElement("h3");
  titulo.textContent = infoProducto.nombre;
  article.appendChild(titulo);

  //Descripción
  const desc = document.createElement("p");
  desc.textContent = infoProducto.descripcion;
  article.appendChild(desc);

  //Precio
  const precio = document.createElement("span");
  precio.className = "precio";
  precio.textContent = infoProducto.precioBase + " €";
  article.appendChild(precio);

  //Selector de Tallas
  const selector = crearSelectorTallas(infoProducto.tallas);
  article.appendChild(selector);

  // Botón
  const btn = document.createElement("button");
  btn.textContent = "Comprar";
  article.appendChild(btn);

  return article;
}

//Select
function crearSelectorTallas(tallasDisponibles) {
  const select = document.createElement("select");

  tallasDisponibles.forEach(talla => {
    const option = document.createElement("option");
    option.value = talla;
    option.textContent = talla;
    select.appendChild(option);
  });

  return select;
}



