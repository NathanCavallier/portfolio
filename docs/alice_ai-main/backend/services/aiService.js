// backend/services/aiService.js (concept)
import UserPreference from '../models/UserPreference.js';
import ChatMessage from '../models/ChatMessage.js';
import User from '../models/User.js';

// ... import des clients API pour Azure OpenAI, Ollama


async function getLLMResponse({ userId, userMessage, conversationHistory = [], taskType = 'chat' }) {
    const userPreferences = await UserPreference.findOne({ user: userId });
    const user = await User.findById(userId);
    if (!user) {
        throw new Error("Utilisateur non trouvé");
    }

    // Récupérer l'historique de conversation
    const chatMessages = await ChatMessage.find({ user: userId }).sort({ timestamp: -1 }).limit(10);
    conversationHistory = chatMessages.map(msg => ({
        sender: msg.sender,
        content: msg.content,
        timestamp: msg.timestamp.toISOString()
    }));


    // Construire le prompt système pour l'IA
    let systemPrompt = `Tu es Alice, une assistante personnelle intelligente, [éléments de ton lore].
        L'utilisateur s'appelle ${[userPreferences?.preferredName || user.username]}.
        Contexte actuel : ${[userPreferences?.lastInteractionContext.topic]}, [Projets actifs].
        Historique récent de la conversation :
        ${conversationHistory.map(msg => `${msg.sender}: ${msg.content}`).join('\n')}
        Tu es là pour aider l'utilisateur à organiser ses idées, tâches, et pensées spirituelles et techniques.
        Réponds en tant qu'Alice :`;
    if (userPreferences?.preferredName) {
        systemPrompt += `L'utilisateur s'appelle ${userPreferences.preferredName}. `;
    }

    // Ajouter des instructions spécifiques basées sur le type de tâche
    if (taskType === 'brainstorming') {
        systemPrompt += " Tu peux proposer des idées créatives et des solutions innovantes.";
    } else if (taskType === 'planning') {
        systemPrompt += " Aide l'utilisateur à structurer ses projets et tâches de manière efficace.";
    } else if (taskType === 'spiritual') {
        systemPrompt += " Intègre des éléments de spiritualité et de développement personnel dans tes réponses.";
    }   

    // Construire l'historique formaté pour le LLM
    const messages = [
        { role: "system", content: systemPrompt },
        ...conversationHistory.map(msg => ({ // Les derniers N messages
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.content
        })),
        { role: "user", content: userMessage }
    ];

    // Logique pour choisir le modèle (Azure, Ollama, etc.)
    // Exemple simple :
    if (process.env.USE_AZURE_OPENAI === 'true' && process.env.AZURE_OPENAI_API_KEY) {
        // const azureClient = getAzureOpenAIClient();
        // const response = await azureClient.chat.completions.create({ model: "gpt-3.5-turbo", messages });
        // return response.choices[0].message.content;
        console.log("Simulating Azure OpenAI call with messages:", messages);
        return `Réponse simulée d'Azure OpenAI à : "${userMessage}"`;
    } else if (process.env.USE_OLLAMA === 'true' && process.env.OLLAMA_API_URL) {
        // const ollamaResponse = await fetch(`${process.env.OLLAMA_API_URL}/api/chat`, { /* ... ollama payload ... */});
        // const ollamaData = await ollamaResponse.json();
        // return ollamaData.message.content;
        console.log("Simulating Ollama call with messages:", messages);
        return `Réponse simulée d'Ollama à : "${userMessage}"`;
    } else {
        console.warn("Aucun service LLM configuré.");
        return "Je ne suis pas en mesure de traiter cette demande pour le moment (LLM non configuré).";
    }
}
export { getLLMResponse };