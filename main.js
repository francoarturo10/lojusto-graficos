// Datos de ejemplo
const datosCategorias = [
    { categoria: "hamburguesas", ventas: 120 },
    { categoria: "pizzas", ventas: 90 },
    { categoria: "broaster", ventas: 70 },
    { categoria: "postres", ventas: 50 },
    { categoria: "bebidas", ventas: 110 }
];

const datosDispersion = [
    { nombre: "Burger XL", precio: 12, popularidad: 80, categoria: "hamburguesas" },
    { nombre: "Pizza Pequeña", precio: 8, popularidad: 60, categoria: "pizzas" },
    { nombre: "Pollo Frito", precio: 10, popularidad: 75, categoria: "broaster" },
    { nombre: "Pastel Chocolate", precio: 5, popularidad: 50, categoria: "postres" },
    { nombre: "Refresco", precio: 3, popularidad: 70, categoria: "bebidas" }
];

const datosLinea = [
    { dia: "Lunes", ventas: 50 },
    { dia: "Martes", ventas: 70 },
    { dia: "Miércoles", ventas: 90 },
    { dia: "Jueves", ventas: 60 },
    { dia: "Viernes", ventas: 100 }
];

// ----------------------- Gráfico de barras -----------------------
const svgBarras = d3.select("#barras")
    .append("svg")
    .attr("width", 500)
    .attr("height", 300);

const x = d3.scaleBand()
    .domain(datosCategorias.map(d => d.categoria))
    .range([50, 450])
    .padding(0.2);

const y = d3.scaleLinear()
    .domain([0, d3.max(datosCategorias, d => d.ventas)])
    .range([250, 50]);

svgBarras.selectAll("rect")
    .data(datosCategorias)
    .enter()
    .append("rect")
    .attr("x", d => x(d.categoria))
    .attr("y", d => y(d.ventas))
    .attr("width", x.bandwidth())
    .attr("height", d => 250 - y(d.ventas))
    .attr("fill", "#ff6f61");

// Ejes
svgBarras.append("g")
    .attr("transform", "translate(0,250)")
    .call(d3.axisBottom(x));

svgBarras.append("g")
    .attr("transform", "translate(50,0)")
    .call(d3.axisLeft(y));

// ----------------------- Gráfico de dispersión -----------------------
const svgDisp = d3.select("#dispersión")
    .append("svg")
    .attr("width", 500)
    .attr("height", 300);

const xDisp = d3.scaleLinear().domain([0, 15]).range([50, 450]);
const yDisp = d3.scaleLinear().domain([0, 100]).range([250, 50]);
const color = d3.scaleOrdinal(d3.schemeCategory10);

function actualizarDispersion(categoria) {
    let datos = categoria === "all" ? datosDispersion : datosDispersion.filter(d => d.categoria === categoria);

    const circles = svgDisp.selectAll("circle").data(datos, d => d.nombre);

    circles.enter()
        .append("circle")
        .merge(circles)
        .attr("cx", d => xDisp(d.precio))
        .attr("cy", d => yDisp(d.popularidad))
        .attr("r", 8)
        .attr("fill", d => color(d.categoria));

    circles.exit().remove();
}

// Ejes
svgDisp.append("g").attr("transform", "translate(0,250)").call(d3.axisBottom(xDisp));
svgDisp.append("g").attr("transform", "translate(50,0)").call(d3.axisLeft(yDisp));

d3.select("#categoriaSelect").on("change", function () {
    actualizarDispersion(this.value);
});

actualizarDispersion("all");

// ----------------------- Gráfico de líneas -----------------------
const svgLinea = d3.select("#linea")
    .append("svg")
    .attr("width", 500)
    .attr("height", 300);

const xLinea = d3.scalePoint()
    .domain(datosLinea.map(d => d.dia))
    .range([50, 450]);

const yLinea = d3.scaleLinear()
    .domain([0, d3.max(datosLinea, d => d.ventas)])
    .range([250, 50]);

const line = d3.line()
    .x(d => xLinea(d.dia))
    .y(d => yLinea(d.ventas));

svgLinea.append("path")
    .datum(datosLinea)
    .attr("fill", "none")
    .attr("stroke", "#ff6f61")
    .attr("stroke-width", 3)
    .attr("d", line);

// Ejes
svgLinea.append("g").attr("transform", "translate(0,250)").call(d3.axisBottom(xLinea));
svgLinea.append("g").attr("transform", "translate(50,0)").call(d3.axisLeft(yLinea));
