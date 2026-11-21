import { textParser } from "../helpers/parser"
import { useQuestionStore } from "../store"
import type { Question } from "../types"

export function QuestionsList(){

    const questions = useQuestionStore( state => state.questions)
    const changeCurrentQuestion = useQuestionStore( state => state.changeCurrentQuestion)
    
    console.log(questions);
    

    return (
    <div className="max-h-2/4 p-5 border border-white rounded-4xl">
        <ul className="flex flex-col gap-1">
            {
                questions.map( (question : Question, index) => {
                    
                    const questionText = question.question.length >= 20 ?  question.question.slice(0, 20).trim() + '...' : question.question

                    return (
                        <li key={index} className="">
                            <button className="text-left bg-blue-950 hover:bg-blue-800 p-1.5 rounded w-full cursor-pointer" onClick={() => changeCurrentQuestion(index)}>
                             {`${index + 1} - ${textParser(questionText)}`}
                            </button>
                        </li>
                    )
                })
            }
        </ul>
    </div>
    )
}