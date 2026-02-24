// Example data (replace with real AI/scan JSON)
const vulnerabilities = [
    {
        file: "src/app.ts",
        vuln: "Command Injection",
        severity: "HIGH",
        explanation: "User input is executed directly with exec(), which can run arbitrary commands.",
        fix: "Use child_process.spawn with sanitized inputs or validate input before execution."
    },
    {
        file: "src/app.ts",
        vuln: "Hardcoded Secret",
        severity: "MEDIUM",
        explanation: "API key is hardcoded in code, exposing sensitive info.",
        fix: "Use environment variables to store secrets."
    }
];

// Populate table
const tbody = document.querySelector("#vuln-table tbody");

vulnerabilities.forEach(v => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${v.file}</td>
        <td>${v.vuln}</td>
        <td style="color:${v.severity === 'HIGH' ? 'red' : 'orange'}">${v.severity}</td>
        <td>${v.explanation}</td>
        <td><pre>${v.fix}</pre></td>
    `;
    tbody.appendChild(row);
});