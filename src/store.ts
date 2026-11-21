import { create } from "zustand";
import type { Question } from "./types";
import { persist } from "zustand/middleware";

interface State {
    currentQuestion: number;
    questions: Question[];
    getQuestions: (questions: Question[]) => void;
    changeCurrentQuestion: (page: number) => void;
    isChangeQuestionPossible: (page: number) => boolean;
    selectAnswer: (answer: string, index: number) => void;
    reset: () => void;
}

export const useQuestionStore = create<State>()(persist(((set, get) => ({
    currentQuestion: 0,
    questions: [],
    getQuestions: (questions) => {
            set(({questions}))
    },
    changeCurrentQuestion: (page: number) => {
        if(!get().isChangeQuestionPossible(page)) return
        set(() => ({currentQuestion : page}))
        
    },
    isChangeQuestionPossible: (page: number) => {
        const questions = get().questions        
        return page >= 0 && page < questions.length
    },
    selectAnswer: (answer: string, index: number) => {
                    
        set( () => {
            const newQuestions = get().questions.map( (q, i) => {
                return i === index ? {...q, userSelect: answer} : q
            })
            return {questions: newQuestions}
        }) 
    },
    reset: () => {
        set({currentQuestion: 0, questions: []})
    }

})),
{
    name: 'questions'
}
))