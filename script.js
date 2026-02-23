function trackPackage() {
  const code = document.getElementById("trackingCode").value.trim();
  const result = document.getElementById("result");

  if (code === "FIL-9021-AMS") {
    result.innerHTML = `
      <div class="card">
        <h3>Status: In Transit</h3>
        <p><strong>Current Location:</strong> Amsterdam Sorting Facility</p>
        <p><strong>Next Stop:</strong> Paris Hub</p>
        <p><strong>Estimated Delivery:</strong> 48 Hours</p>
      </div>
    `;
  } else if (code === "FIL-5582-NYC") {
    result.innerHTML = `
      <div class="card">
        <h3>Status: Cleared Customs</h3>
        <p><strong>Current Location:</strong> New York Port</p>
        <p><strong>Estimated Delivery:</strong> 24 Hours</p>
      </div>
    `;
  } else {
    result.innerHTML = `
      <div class="card error">
        Tracking code not found. Please contact FASTEST INTERNATIONAL LOGISTICS support.
      </div>
    `;
  }
}
