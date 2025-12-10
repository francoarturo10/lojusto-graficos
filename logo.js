const width = 300;
const height = 250;

const svgLogo = d3.select("#logo")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

// Centro del logo
const centerX = width / 2;
const centerY = 80;

// ------------------ Sombra (elipse) ------------------
svgLogo.append("ellipse")
    .attr("cx", centerX)
    .attr("cy", centerY + 30)
    .attr("rx", 80)
    .attr("ry", 20)
    .attr("fill", "#f7d794");

// ------------------ Pan (rectángulos) ------------------
svgLogo.append("rect")
    .attr("x", centerX - 70)
    .attr("y", centerY + 10)
    .attr("width", 140)
    .attr("height", 20)
    .attr("fill", "#7a3e3e");

svgLogo.append("rect")
    .attr("x", centerX - 70)
    .attr("y", centerY + 5)
    .attr("width", 140)
    .attr("height", 5)
    .attr("fill", "#f1c40f");

svgLogo.append("rect")
    .attr("x", centerX - 70)
    .attr("y", centerY)
    .attr("width", 140)
    .attr("height", 5)
    .attr("fill", "#2ecc71");

// ------------------ Pan superior (arco) ------------------
svgLogo.append("path")
    .attr("d", d3.arc()
        .innerRadius(0)
        .outerRadius(70)
        .startAngle(Math.PI)
        .endAngle(0)()
    )
    .attr("transform", `translate(${centerX}, ${centerY})`)
    .attr("fill", "#f7d794");

// ------------------ Texto principal ------------------
svgLogo.append("text")
    .attr("x", centerX)
    .attr("y", 170)
    .attr("text-anchor", "middle")
    .attr("font-family", "Impact, sans-serif")
    .attr("font-size", "30px")
    .attr("fill", "#e74c3c")
    .text("Lo Justo");

// ------------------ Texto secundario ------------------
svgLogo.append("text")
    .attr("x", centerX)
    .attr("y", 195)
    .attr("text-anchor", "middle")
    .attr("font-family", "sans-serif")
    .attr("font-size", "16px")
    .attr("fill", "#333")
    .text("¡Sabor y Calidad!");
