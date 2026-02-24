import axios from "axios";

export async function analyzeVulnerability(vulnData: string) {
  const response = await axios.post("http://localhost:11434/api/generate", {
    model: "llama3",
    prompt: `
You are a secure coding expert.

Analyze this vulnerability report:
${vulnData}

Provide:
1. Explanation
2. Risk impact
3. Secure fix
4. Patched code
`
  });

  return response.data.response;
}