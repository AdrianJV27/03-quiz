import type React from "react"
import { useQuestionStore } from "../store"

export function QuestionSlider({children}) {
        const currentQuestion = useQuestionStore((state) => state.currentQuestion)
        const changeCurrentQuestion = useQuestionStore((state) => state.changeCurrentQuestion)
        const isChangeQuestionPossible = useQuestionStore((state) => state.isChangeQuestionPossible)

    return (
        <>
            <div className='actions flex items-center gap-5 justify-between'>
                <button disabled={currentQuestion === 0} onClick={() => {changeCurrentQuestion(currentQuestion - 1)}} className='border rounded-2xl px-4 text-2xl hover:bg-sec-c cursor-pointer transition-colors h-12'>
                    ← 
                </button>
                <div>
                    {children}
                </div>
                <button disabled={!isChangeQuestionPossible(currentQuestion + 1)} onClick={() => {changeCurrentQuestion(currentQuestion + 1)}}className='border rounded-2xl px-4 text-2xl hover:bg-sec-c cursor-pointer transition-colors h-12'>
                    →
                </button>
            </div>
        </>
    )
}