import { useMemo } from "react"
import { useQuestionStore } from "../store"
import { QuestionSlider } from "./QuestionSlider"
//import { punctuationQuestions } from "../helpers/punctuationQuestions"
import { textParser } from "../helpers/parser"
import { QuestionsList } from "./QuestionsList"
import { CircleGraphic } from "./CircleGraphic"



export function Game() {
    const questions = useQuestionStore((state) => state.questions)
    const currentQuestion = useQuestionStore((state) => state.currentQuestion)
    const selectAnswer = useQuestionStore((state) => state.selectAnswer)
    const reset = useQuestionStore((state) => state.reset)

    const question = useMemo( () => {    
        return questions[currentQuestion]
    }, [currentQuestion, questions])

    //Podria hacer un useMemo pero no se si es mejor dejarlo asi
   // const {correct, incorrect, unanswered} = punctuationQuestions(questions)

    //cambiar esto y usar el del store
    const checkAnswer = (item: string) => {
        if(question.userSelect === item && question.userSelect === question.correct_answer
            || question.userSelect != undefined && item === question.correct_answer){

                return 'bg-green-600/40 border-2 border-green-700'
        }else if(question.userSelect === item){
            return 'bg-red-600/40 border-2 border-red-700'
        }else{ return '' }
    }
    //

    const handleClick = (item: string) =>  (
            () => { 
                if(question.userSelect) return
                selectAnswer(item ,currentQuestion)
            })

    return (
    <div>
        <div className='questions-number w-full text-xl p-3 flex flex-col items-center'>
            <div>
                <p>Question {currentQuestion + 1} of {questions.length}</p>
            </div>
            <div className="w-96 bg-blue-100/60 rounded-full h-2 mt-3">
                <div className="bg-blue-600/60 h-2 rounded-full w-3 transition-all" style={{width: `${(currentQuestion+1)*100/questions.length}%`}}></div>
            </div>
        </div>
        <div className="flex gap-3">
            <QuestionsList/>
            <div className="flex flex-col gap-3.5 w-3xl ">
                <QuestionSlider>
                    <div className='card min-h-96 border p-10 rounded-4xl shadow-2xl bg-sky-950 flex items-center justify-center'>
                        <div className='question text-3xl p-3'>
                            <h3>{textParser(question.question)}</h3>
                        </div>
                    </div>
                </QuestionSlider>
                <div className='answer p-3'>
                    <ul className='grid grid-cols-2 gap-2 text-2xl'>
                        {
                        question.allAnswers?.map((item) => {                        
                            return (
                            <li 
                            onClick={handleClick(item)} 
                            key={item} 
                            className={`${checkAnswer(item)} rounded-xl transition-colors border p-4 ${question.isCorrectAnswer ?? 'hover:hover:bg-fuchsia-800/40 cursor-pointer' }`}>
                            {textParser(item)}
                            </li>
                            )
                        })
                        }
                    </ul>
                </div>

                
            </div>

            <div className="h-96 border border-white rounded-4xl p-5 max-h-2/4 flex flex-col justify-between">
                <div>
                    <CircleGraphic/>
                </div>
                <div>
                    <button className="bg-green-500/40 border-2 border-green-400 hover:bg-green-500/60 cursor-pointer text-white text-black py-1 px-5 rounded-4xl" onClick={reset}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    </div>
)
}