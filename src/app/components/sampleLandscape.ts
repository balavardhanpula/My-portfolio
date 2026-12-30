/** Draws the sample picture for FitDemo. The grain makes it compress like a photo instead of a flat drawing. */
const ridges = [
  { colour: "#b06e90", top: 0.56, height: 0.17, peaks: 3, seed: 11 },
  { colour: "#8a5784", top: 0.64, height: 0.16, peaks: 4, seed: 37 },
  { colour: "#634676", top: 0.72, height: 0.15, peaks: 5, seed: 71 },
  { colour: "#43366a", top: 0.81, height: 0.13, peaks: 6, seed: 5 },
  { colour: "#282350", top: 0.9, height: 0.12, peaks: 7, seed: 93 },
];

const random = (value: number) => {
  const scaled = Math.sin(value * 127.1) * 43758.5453;
  return scaled - Math.floor(scaled);
};

const smoothNoise = (position: number, seed: number) => {
  const cell = Math.floor(position);
  const offset = position - cell;
  const blend = offset * offset * (3 - 2 * offset);
  return random(cell + seed) * (1 - blend) + random(cell + 1 + seed) * blend;
};

export function drawSampleLandscape(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const sky = context.createLinearGradient(0, 0, 0, height * 0.72);
  sky.addColorStop(0, "#2b3a6b");
  sky.addColorStop(0.32, "#6d5a93");
  sky.addColorStop(0.6, "#d3778c");
  sky.addColorStop(0.82, "#f0a689");
  sky.addColorStop(1, "#f8cfa0");
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const sunX = width * 0.68;
  const sunY = height * 0.44;
  const glow = context.createRadialGradient(sunX, sunY, 0, sunX, sunY, height * 0.5);
  glow.addColorStop(0, "rgba(255,226,170,.75)");
  glow.addColorStop(1, "rgba(255,226,170,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#fff0cf";
  context.beginPath();
  context.arc(sunX, sunY, height * 0.055, 0, Math.PI * 2);
  context.fill();

  for (const ridge of ridges) {
    context.fillStyle = ridge.colour;
    context.beginPath();
    context.moveTo(0, height);
    for (let x = 0; x <= width; x += 2) {
      let elevation = 0;
      let strength = 1;
      let frequency = 1;
      for (let octave = 0; octave < 6; octave += 1) {
        elevation += smoothNoise((x / width) * ridge.peaks * frequency, ridge.seed + octave * 17) * strength;
        strength *= 0.5;
        frequency *= 2.1;
      }
      context.lineTo(x, height * (ridge.top + ridge.height * (0.95 - elevation)));
    }
    context.lineTo(width, height);
    context.fill();
  }

  const pixels = context.getImageData(0, 0, width, height);
  let state = 7;
  for (let index = 0; index < pixels.data.length; index += 4) {
    state = (state * 16807) % 2147483647;
    const grain = (state / 2147483647 - 0.5) * 17;
    pixels.data[index] += grain;
    pixels.data[index + 1] += grain;
    pixels.data[index + 2] += grain;
  }
  context.putImageData(pixels, 0, 0);
  return canvas;
}
