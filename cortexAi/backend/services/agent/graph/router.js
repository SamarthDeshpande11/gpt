import { getModel } from "../config/llmModels"

export const router = async(state)=>{
    const llm=await getModel("router")
    const prompt=`You are an agent router
    Available agents:
    -chat
    -search
    -coding
    -pdf
    -ppt
    -vision

    Rules:
    chat:
    General conversation,
    explainations,
    learning,
    question.


    search:
    Current events,
    latest information,
    news,
    recent developments,
    internet lookup.

    coding:
    Generate Code,
    dubug code,
    build projetcs,
    architecture,
    API Design.

    pdf:
    Questions and generate PDFs,
    or document context.

    ppt:
    Questions about generate ppts,
    or ppt context.

    vision:
    generate image,
    create image.


    Return Only one word:

    chat 
    search
    coding
    pdf
    ppt
    vision

    user query:
        ${state.prompt}
    `

const response=await llm.invoke(prompt)
console.log(response)
return {
    ...state,
    agent:response.content.trim().toLowerCase()
}

}