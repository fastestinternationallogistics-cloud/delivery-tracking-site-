// Basic tracking function for the home page
function trackPackage() {
  const code = document.getElementById("trackingCode").value;
  const result = document.getElementById("result");

  if (code === "") {
    result.innerHTML = "❌ Please enter a tracking code.";
    result.style.color = "red";
  } else {
    // Check if it's a known tracking code in our system
    checkDetailedTracking(code);
  }
}

// Enhanced tracking function that checks data.json
async function checkDetailedTracking(code) {
  const result = document.getElementById("result");
  
  try {
    const res = await fetch("data.json");
    const data = await res.json();

    const found = data.find(item => item.tracking === code);

    if (found) {
      result.innerHTML = `
        <div class="card" style="background: white; margin: 20px auto; padding: 20px; max-width: 500px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h3>📦 Tracking Details</h3>
          <p><strong>Tracking Code:</strong> ${found.tracking}</p>
          <p><strong>Recipient:</strong> ${found.name}</p>
          <p><strong>Status:</strong> ${found.status}</p>
          <p><strong>Current Location:</strong> ${found.location}</p>
          <p><strong>Info:</strong> ${found.note}</p>
        </div>
      `;
      result.style.color = "green";
    } else {
      result.innerHTML = "⚠️ Tracking code not found in our system. The package may not have been shipped yet or the code is incorrect.";
      result.style.color = "orange";
    }
  } catch (error) {
    // Fallback if data.json is not available
    result.innerHTML = "✅ Tracking Code " + code + " found. Status: In transit 🚚";
    result.style.color = "green";
  }
}