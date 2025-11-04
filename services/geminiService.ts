
import { GoogleGenAI, Type } from "@google/genai";
import { OnePersonResponse, TwoPersonResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const onePersonSchema = {
  type: Type.OBJECT,
  properties: {
    userOptions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          option: { type: Type.STRING },
          isBiased: { type: Type.BOOLEAN },
          biasReasoning: { type: Type.STRING },
        },
        required: ["option", "isBiased", "biasReasoning"],
      },
    },
    bestOption: { type: Type.STRING, nullable: true },
    aiSuggestion: {
      type: Type.OBJECT,
      nullable: true,
      properties: {
        option: { type: Type.STRING },
        reasoning: { type: Type.STRING },
      },
      required: ["option", "reasoning"],
    },
  },
  required: ["userOptions", "bestOption", "aiSuggestion"],
};

export const getUnbiasedSolution = async (prompt: string): Promise<OnePersonResponse> => {
  const systemInstruction = "You are Thinker AI, an unbiased judge. Your purpose is to analyze user-provided scenarios and options to identify the most fair and objective solution. You must be impartial and base your decisions on logic and ethical principles.";
  const requestPrompt = `A user is facing a dilemma and has proposed the following. Please identify the options presented in their speech, analyze them for bias, and select the most unbiased one. If all options are biased, please propose a new, fair, and unbiased solution. \n\nUser's speech: "${prompt}"`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: requestPrompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: onePersonSchema,
    },
  });

  const jsonText = response.text.trim();
  return JSON.parse(jsonText);
};


const twoPersonSchema = {
    type: Type.OBJECT,
    properties: {
        summary1: { type: Type.STRING },
        summary2: { type: Type.STRING },
        verdict: {
            type: Type.OBJECT,
            properties: {
                decision: { type: Type.STRING },
                reasoning: { type: Type.STRING },
            },
            required: ['decision', 'reasoning'],
        },
        compromise: { type: Type.STRING, nullable: true },
        philosophicalQuote: {
            type: Type.OBJECT,
            properties: {
                quote: { type: Type.STRING },
                philosopher: { type: Type.STRING },
            },
            required: ['quote', 'philosopher'],
        },
    },
    required: ['summary1', 'summary2', 'verdict', 'compromise', 'philosophicalQuote'],
};

export const judgeDispute = async (person1Argument: string, person2Argument: string): Promise<TwoPersonResponse> => {
    const systemInstruction = "You are Thinker AI, an unbiased judge. Your role is to analyze a dispute between two parties. You must listen to both sides, determine the most logical and ethical conclusion, and provide a judgment. If a middle ground is possible, suggest a compromise. Support your final verdict with a relevant quote from a famous philosopher to emphasize the principles of fairness and reason.";
    const requestPrompt = `Two parties are in a dispute. Please analyze their arguments and provide an unbiased judgment.\n\nPerson 1's Argument: "${person1Argument}"\n---\nPerson 2's Argument: "${person2Argument}"`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: requestPrompt,
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: twoPersonSchema,
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
};
