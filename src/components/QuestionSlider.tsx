import { useQuestionStore } from "../store"
import { useEffect, type ReactNode } from "react"

export function QuestionSlider({children}: {children: ReactNode}) {
        const currentQuestion = useQuestionStore((state) => state.currentQuestion)
        const changeCurrentQuestion = useQuestionStore((state) => state.changeCurrentQuestion)
        const isChangeQuestionPossible = useQuestionStore((state) => state.isChangeQuestionPossible)

        useEffect(() => {
            const slideArrowKey = (event: KeyboardEvent) => {
                if(event.code === 'ArrowLeft'){
                    changeCurrentQuestion( currentQuestion - 1)
                }else if (event.code === 'ArrowRight') {
                    changeCurrentQuestion( currentQuestion + 1)
                }
            }
            document.addEventListener('keydown', slideArrowKey)

            return () => document.removeEventListener('keydown', slideArrowKey)
        }, [currentQuestion, changeCurrentQuestion])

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