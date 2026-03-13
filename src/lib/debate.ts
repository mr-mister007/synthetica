import { genAI } from './gemini';

export type Persona = {
  name: string;
  role: string;
  description: string;
};

export type DebateStance = {
  persona: Persona;
  stance: string;
};

export type DebateRebuttal = {
  persona: Persona;
  rebuttal: string;
};

export type DebateResult = {
  personas: Persona[];
  stances: DebateStance[];
  rebuttals: DebateRebuttal[];
  synthesis: string;
};

const MODEL_NAME = 'gemini-1.5-flash';

export async function orchestrateDebate(topic: string, onProgress: (msg: string) => void): Promise<DebateResult> {
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });
  onProgress("Defining personas and gathering initial perspectives...");
  
  // 1. Define Personas AND Stances in ONE call
  const initialPrompt = `Analyze the topic: "${topic}"
Define 3 distinct expert personas with differing viewpoints. For each persona, provide their initial stance on the topic.

Respond ONLY with a JSON array of objects:
{
  "personas": [
    {
      "name": "string",
      "role": "string",
      "description": "string",
      "initialStance": "string (around 150 words)"
    }
  ]
}`;

  const initialRes = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: initialPrompt }] }],
    generationConfig: { responseMimeType: 'application/json' }
  });

  const initialData = JSON.parse(initialRes.response.text() || "{}");
  const personas: Persona[] = initialData.personas;
  const stances: DebateStance[] = personas.map((p: any) => ({
    persona: p,
    stance: p.initialStance
  }));

  onProgress(`Experts defined: ${personas.map(p => p.name).join(', ')}. Initial stances gathered.`);

  // 2. Generate ALL Rebuttals in ONE call
  onProgress("Running the debate round (all experts are critiquing each other)...");
  const stancesContext = stances.map(s => `[${s.persona.name}]: ${s.stance}`).join('\n\n');
  
  const rebuttalPrompt = `Topic: "${topic}"
Here are the initial stances from 3 experts:
${stancesContext}

Act as each expert in turn and provide a sharp rebuttal to the other two arguments. 
Respond ONLY with a JSON array of objects:
{
  "rebuttals": [
    {
      "personaName": "string (matching the names above)",
      "rebuttal": "string (around 150 words)"
    }
  ]
}`;

  const rebuttalRes = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: rebuttalPrompt }] }],
    generationConfig: { responseMimeType: 'application/json' }
  });

  const rebuttalData = JSON.parse(rebuttalRes.response.text() || "{}");
  const rebuttals: DebateRebuttal[] = personas.map(p => ({
    persona: p,
    rebuttal: rebuttalData.rebuttals.find((r: any) => r.personaName === p.name)?.rebuttal || ""
  }));

  // 3. Synthesize Report
  onProgress("The Synthesizer is writing the final report...");
  const fullDebateContext = `
TOPIC: ${topic}
INITIAL STANCES:
${stancesContext}
REBUTTALS:
${rebuttals.map(r => `[${r.persona.name}]: ${r.rebuttal}`).join('\n\n')}
`;

  const synthesisPrompt = `You are an impartial Synthesizer. Review the debate on "${topic}".
Write a comprehensive Markdown report with:
1. **Executive Summary**
2. **Points of Consensus**
3. **Points of Contention**
4. **Underlying Biases & Unknowns**

TRANSCRIPT:
${fullDebateContext}`;

  const synthesisRes = await model.generateContent({
    contents: [{ role: 'user', parts: [{ text: synthesisPrompt }] }]
  });
  
  onProgress("Debate complete.");
  return {
    personas,
    stances,
    rebuttals,
    synthesis: synthesisRes.response.text() || ""
  };
}