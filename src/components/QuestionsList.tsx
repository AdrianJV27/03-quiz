import { useEffect } from "react"
import { textParser } from "../helpers/parser"
import { useQuestionStore } from "../store"
import type { Question } from "../types"

export function QuestionsList(){

    const questions = useQuestionStore( state => state.questions)
    const currentQuestion = useQuestionStore( state => state.currentQuestion)
    const changeCurrentQuestion = useQuestionStore( state => state.changeCurrentQuestion)    


    useEffect( () => {        
        const element = document.getElementById(`question-${currentQuestion}`)

        element?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        })
    },
        [currentQuestion])

    return (
    <div className="border border-white rounded-4xl p-6 h-96 overflow-hidden">
        <div className="overflow-y-scroll scrollbar-thin scrollbar-thumb-blue-600 h-86 ">
            <ul className="flex flex-col gap-1">
                {
                    questions.map( (question : Question, index) => {
                        
                        const questionText = question.question.length >= 20 ?  textParser(question.question).slice(0, 20).trim() + '...' : question.question
                        let bgClass

                        if(question.isCorrectAnswer === true){
                            bgClass = currentQuestion === index ? 'bg-green-600' : 'bg-green-400'
                        } else if(question.isCorrectAnswer === false){
                            bgClass = currentQuestion === index ? 'bg-red-600' : 'bg-red-400'
                        } else {
                            bgClass = currentQuestion === index ? 'bg-blue-600' : ''
                        }
                                            
                        return (
                            <li key={index} id={`question-${index}`}>
                                <button className={`${bgClass} text-left hover:bg-blue-800 p-1.5 rounded w-full cursor-pointer`} onClick={() => changeCurrentQuestion(index)}>
                                {`${index + 1} - ${questionText}`}
                                </button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    </div>

    )
}