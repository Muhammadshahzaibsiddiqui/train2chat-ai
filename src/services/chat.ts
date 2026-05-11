
class ChatClass {

  chat = (userMessage: object, agent = "groq") => {
    const API_PATH = `/api/chat`;

    return new Promise((resolve, reject) => {
      fetch(API_PATH, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...userMessage, agent })
      }).then(async res => {
        const data = await res.json();

        resolve(data)
      }).catch(e => {
        reject(e.response)
      });
    })
  }
}

const ChatServices = new ChatClass;

export { ChatServices };
