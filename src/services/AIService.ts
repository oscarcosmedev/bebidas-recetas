import {streamText} from 'ai'
import { openrouter } from '../lib/ai'

export default {
    async generateRecipe(prompt: string) {
        const result = streamText({
            model: openrouter('meta-llama/llama-3.3-8b-instruct:free'),
            prompt: prompt,
            system: `Actúa como un bartender con más de 20 años de experiencia y alguna vez le sirvió una bebida a James Bond`,
            temperature: 1
        })
        
        return result.textStream
    }
}