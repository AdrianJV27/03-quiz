import { shuffle } from "../helpers/shuffle";
import type { Question } from "../types";

interface APIResponse{
    category: string;
    type: string;
    difficulty: string;
    amount: string;

}

export async function getQuestionsAPI({category, type = 'boolean', difficulty = 'medium', amount = '10'} : APIResponse) {
        const res = await fetch(`https://opentdb.com/api.php?${amount ? `amount=${amount}` : ''}&${category ? `category=${category}` : ''}&${type ? `type=${type}` : ''}&${difficulty ? `difficulty=${difficulty}` : ''}`)
        const data = await res.json()
        const newQuestions = data.results.map((item: Question) => {
            return({
            ...item,
            allAnswers: shuffle([
                ...item.incorrect_answers,
                item.correct_answer,
            ])
        })})

        return newQuestions
    }