const apiKey = "AIzaSyCbbuDwFXxsSNmWWzEmPnIBzMgI_-qz4QI";
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function checkModels() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log("AVAILABLE MODELS:");
    if (data.models) {
      data.models.forEach(m => console.log(`- ${m.name}`));
    } else {
      console.log("No models found. Response:", JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

checkModels();
