
class BotClass {

    knowledgeFilesList = () => {

        const API_PATH = `/api/bot/knowledge-list`;

        return new Promise((resolve, reject) => {
            fetch(API_PATH, {
                method: "GET",
            }).then(async res => {
                const data = await res.json();
                resolve(data)
            }).catch(e => {
                reject(e.response)
            });
        })
    }

    knowledgeUpload = (payload: File) => {

        const API_PATH = `/api/bot/knowledge-upload`;

        return new Promise((resolve, reject) => {
            fetch(API_PATH, {
                method: "POST",
                body: payload
            }).then(async res => {
                const data = await res.json();
                resolve(data)
            }).catch(e => {
                reject(e.response)
            });
        })
    }
   
    knowledgeFileDelete = (filename: string) => {

        const API_PATH = `/api/bot/knowledge-delete`;

        return new Promise((resolve, reject) => {
            fetch(API_PATH, {
                method: "DELETE",
                body: JSON.stringify({ filename })
            }).then(async res => {
                const data = await res.json();
                resolve(data)
            }).catch(e => {
                reject(e.response)
            });
        })
    }

    trainBot = () => {

        const API_PATH = `/api/bot/knowledge-train`;

        return new Promise((resolve, reject) => {
            fetch(API_PATH, {
                method: "POST"
            }).then(async res => {
                const data = await res.json();
                resolve(data)
            }).catch(e => {
                reject(e.response)
            });
        })
    }
}

const BotServices = new BotClass
export { BotServices };