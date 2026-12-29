import "dotenv/config";

const getApiResponse = async (message)=>{
        const option={
            method:"POST",
            headers:{
                "content-type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body:JSON.stringify({
            model:"openai/gpt-oss-120b",
            messages:[{
                role:"user",
                content:message
            }]
            
        })
    }
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions",option);
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.log(error);
    }
}

export default getApiResponse;