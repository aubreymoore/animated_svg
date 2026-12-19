console.clear();

const svg_path = "temp.svg"
const svgns = "http://www.w3.org/2000/svg";
let count = 0;
const colorArray = ["#94c356", "#46a4cc", "#a63e4b"];

// Keep a reference to the dynamically loaded <svg>
let demo = null;

function animateViewBox() {
  if (!demo) {
    console.warn("SVG is not loaded yet.");
    return;
  }

  const moveTo = this.getAttribute("data-view");
  if (!moveTo) return;

  gsap.to(demo, {
    duration: 1,
    attr: { viewBox: moveTo },
    ease: "power3.inOut"
  });
}

function bindButtons() {
  const buttons = gsap.utils.toArray("button");
  buttons.forEach((btn) => {
    btn.removeEventListener("click", animateViewBox);
    btn.addEventListener("click", animateViewBox);
  });
}

async function loadSVG() {
  try {
    const response = await fetch(svg_path);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const svgText = await response.text();
    const container = document.getElementById("svg-container");

    if (!container) {
      throw new Error("Missing #svg-container element in HTML.");
    }

    container.innerHTML = svgText;

    // Select the <svg> *after* injecting it
    demo = container.querySelector("svg");
    if (!demo) {
      throw new Error("No <svg> element found inside temp.svg.");
    }

    console.log("SVG loaded successfully:", demo);
    bindButtons();

    // Start your animation or manipulation function here
    // startAnimation(demo);
  } catch (error) {
    console.error("Failed to load SVG:", error);
  }
}

loadSVG();
