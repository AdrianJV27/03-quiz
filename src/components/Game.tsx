import { useMemo } from "react"
import { useQuestionStore } from "../store"
import { QuestionSlider } from "./QuestionSlider"
//import { punctuationQuestions } from "../helpers/punctuationQuestions"
import { textParser } from "../helpers/parser"
import { QuestionsList } from "./QuestionsList"
import { CircleGraphic } from "./circleGraphic"



export function Game() {
    const questions = useQuestionStore((state) => state.questions)
    const currentQuestion = useQuestionStore((state) => state.currentQuestion)
    const selectAnswer = useQuestionStore((state) => state.selectAnswer)
    const reset = useQuestionStore((state) => state.reset)
    const correct = useQuestionStore((state) => state.correct)
    const incorrect = useQuestionStore((state) => state.incorrect)
    const unanswered = useQuestionStore((state) => state.unanswered)

    const question = useMemo( () => {    
        return questions[currentQuestion]
    }, [currentQuestion, questions])

    //Podria hacer un useMemo pero no se si es mejor dejarlo asi
   // const {correct, incorrect, unanswered} = punctuationQuestions(questions)

    //cambiar esto y usar el del store
    const checkAnswer = (item: string) => {
        if(question.userSelect === item && question.userSelect === question.correct_answer
            || question.userSelect != undefined && item === question.correct_answer){

                return 'green'
        }else if(question.userSelect === item){
            return 'red'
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
        <div className='questions-number w-full text-xl p-3'>
            <p>Question {currentQuestion + 1} of {questions.length}</p>
            <div className="w-full bg-amber-100 rounded-full h-2 mt-3">
                <div className="bg-amber-600 h-2 rounded-full w-3 transition-all" style={{width: `${(currentQuestion+1)*100/questions.length}%`}}></div>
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
                            style={{backgroundColor: checkAnswer(item)}} 
                            className='rounded-4xl transition-colors border-2 p-4 hover:bg-sec-c cursor-pointer'>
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
                    <button className="bg-green-500 hover:bg-green-600 cursor-pointer text-black p-5 rounded-4xl" onClick={reset}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    </div>

    )
}