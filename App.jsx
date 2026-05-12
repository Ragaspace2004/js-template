import { useState } from "react";

// SECURITY ISSUE: Hardcoded API key (will be caught by Gitleaks)
const API_KEY = "sk-proj-abcdefghijklmnopqrstuvwxyz1234567890";

function App() {
  const [html, setHtml] = useState("");

  const handleSubmit = (userInput) => {
    // SECURITY ISSUE: XSS vulnerability via dangerouslySetInnerHTML (caught by ESLint)
    setHtml(userInput);
  };

  // Use the API_KEY to avoid unused variable warning
  console.log("API Key loaded:", API_KEY ? "Yes" : "No");

  // FORMATTING ISSUE: Inconsistent spacing (will be caught by Prettier)
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];

  return (
    <div className="App">
      <h1>React Security Demo</h1>

      {/* SECURITY ISSUE: Dangerous HTML rendering */}
      <div dangerouslySetInnerHTML={{ __html: html }} />

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button onClick={() => handleSubmit('<script>alert("XSS")</script>')}>
        Test XSS
      </button>
    </div>
  );
}

export default App;
