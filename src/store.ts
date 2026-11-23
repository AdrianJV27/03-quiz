import { create } from "zustand";
import type { Question } from "./types";
import { persist } from "zustand/middleware";
import { punctuationQuestions } from "./helpers/punctuationQuestions";

interface State {
    currentQuestion: number;
    questions: Question[];
    correct: number;
    incorrect: number;
    unanswered: number;
    getQuestions: (questions: Question[]) => void;
    changeCurrentQuestion: (page: number) => void;
    isChangeQuestionPossible: (page: number) => boolean;
    selectAnswer: (answer: string, index: number) => void;
    setScore: () => void;
    reset: () => void;
}

    const checkAnswer = (question: Question, answer: string) => {
        return question.correct_answer === answer
    }

export const useQuestionStore = create<State>()(persist(((set, get) => ({
    currentQuestion: 0,
    questions: [],
    correct: 0,
    incorrect: 0,
    unanswered: 0,
    getQuestions: (questions) => {
            set(({questions, unanswered: questions.length}))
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
                const isCorrect = checkAnswer(q, answer)
                return i === index ? {...q, userSelect: answer, isCorrectAnswer: isCorrect} : q
            })
            return {questions: newQuestions}
        }) 
        get().setScore()

    },
    reset: () => {
        set(
            {
            currentQuestion: 0,
            questions: [],
            correct: 0,
            incorrect: 0,
            unanswered: 0
            }
            )
    },
    setScore: () => {
        const {correct, incorrect, unanswered } = punctuationQuestions(get().questions)
        set({correct, incorrect, unanswered})
    }

})),
{
    name: 'questions'
}
))