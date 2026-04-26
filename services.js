const serviceData = [
  { name: "Typesetting Services", sub: ["PowerPoint", "Word", "Excel", "Publisher"] },
  { name: "Electronics Services", sub: ["Smart Watches", "Mobile Phones", "Televisions", "Laptops", "Smart Torches"] },
  { name: "Electrical Products", sub: [
    "Cables","CCTV Systems","Air Conditioners","Bulbs","Solar Systems","Sockets","Switches",
    "Circuit Breakers","Distribution Boards","Transformers","Generators","Inverters",
    "Battery Backup Units","Surge Protectors","Extension Cords","Smart Plugs","Lighting Fixtures",
    "Fans","Water Heaters","Industrial Motors"
  ]},
  { name: "Electrical Services", sub: ["Maintenance", "Installation", "Wiring", "Troubleshooting", "Safety Inspections"] },
  { name: "Design Services", sub: ["Flyers", "Brochures", "Banners", "Logos", "Business Cards", "Posters", "Social Media Graphics"] },
  { name: "Plumbing Services", sub: ["Leak Repair", "Pipe Installation", "Drain Cleaning", "Water Heater Setup"] },
  { name: "IT Support", sub: ["Computer Repair", "Network Setup", "Software Installation", "Virus Removal"] },
  { name: "Web Development", sub: ["Website Design", "E-commerce Setup", "Hosting", "SEO Optimization"] },
  { name: "Civil Registration", sub: ["Birth Certificate", "Marriage Certificate", "Death Certificate"] },
  { name: "Police Clearance", sub: ["Certificate of Good Conduct"] },
  { name: "NTSA Services", sub: ["Driving License", "Vehicle Registration", "Inspection"] },
  { name: "Land Services", sub: ["Title Deed Search", "Transfer", "Survey"] },
  { name: "County Government", sub: ["Business Permit", "Rates Payment", "Market Fees"] }
];

const grid = document.getElementById("services-grid");

// Render services grid
serviceData.forEach(service => {
  const card = document.createElement("div");
  card.className = "service";

  const header = document.createElement("div");
  header.className = "service-header";
  header.innerText = service.name;

  const content = document.createElement("div");
  content.className = "service-content";

  service.sub.forEach(s => {
    const p = document.createElement("p");
    p.innerText = s;

    const btn = document.createElement("button");
    btn.className = "order-btn";
    btn.innerText = "Order";
    btn.addEventListener("click", () => {
      toggleOrderPanel(service.name);
    });

    p.appendChild(btn);
    content.appendChild(p);
  });

  header.addEventListener("click", () => {
    document.querySelectorAll(".service-content").forEach(c => c.classList.remove("active"));
    content.classList.add("active");
  });

  card.appendChild(header);
  card.appendChild(content);
  grid.appendChild(card);
});

let orderInProgress = false; // prevent double sending

function toggleOrderPanel(mainService) {
  const panel = document.getElementById("order-panel");
  panel.style.display = "block";
  panel.dataset.service = mainService;

  // Reset inputs
  document.getElementById("order-email").value = "";
  document.getElementById("order-whatsapp").value = "";
  document.getElementById("order-file").value = "";
  document.getElementById("order-camera").value = "";
  document.getElementById("send-btn").disabled = true;
  orderInProgress = false;

  // Show extra options only for Typesetting
  if (mainService === "Typesetting Services") {
    document.getElementById("typesetting-options").style.display = "block";
  } else {
    document.getElementById("typesetting-options").style.display = "none";
  }
}

function validateOrderForm() {
  const email = document.getElementById("order-email").value.trim();
  const whatsapp = document.getElementById("order-whatsapp").value.trim();
  const mainService = document.getElementById("order-panel").dataset.service;

  let valid = email !== "" && email.includes("@") && whatsapp !== "";

  if (mainService === "Typesetting Services") {
    const file = document.getElementById("order-file").files[0];
    const cameraFile = document.getElementById("order-camera").files[0];
    if (!file && !cameraFile) {
      valid = false;
    }
  }

  document.getElementById("send-btn").disabled = !valid;
}

document.getElementById("order-form").addEventListener("submit", async function(e) {
  e.preventDefault();

  if (orderInProgress) {
    alert("⚠️ Please wait for the system to refresh before placing another order.");
    return;
  }

  orderInProgress = true;
  document.getElementById("send-btn").disabled = true;

  const formData = new FormData(this);

  const response = await fetch("/send-order", {
    method: "POST",
    body: formData
  });

  const result = await response.text();

  if (result.includes("invalid email")) {
    alert("❌ The email address does not exist. Please use a valid email.");
    orderInProgress = false;
    document.getElementById("send-btn").disabled = false;
  } else {
    alert("✅ Order submitted successfully!");
    setTimeout(() => {
      document.getElementById("order-email").value = "";
      document.getElementById("order-whatsapp").value = "";
      document.getElementById("order-file").value = "";
      document.getElementById("order-camera").value = "";
      orderInProgress = false;
    }, 3000);
  }
});
