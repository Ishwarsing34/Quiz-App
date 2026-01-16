import { useRef, useState } from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

const Quiz = () => {

    let [index, setIndex] = useState(0);
    let [que, setQue] = useState(data[index]);
    let [lock, setLock] = useState(false);
    let [score, setScore] = useState(0);
    let [result, setResult] = useState(false);

    let option1 = useRef(null);

    let option2 = useRef(null);

    let option3 = useRef(null);

    let option4 = useRef(null);



    let op_Array = [option1, option2, option3, option4];



    const checkAns = (e, ans) => {

        if (lock === false) {

            if (index === data.length - 1) {

                if (que.ans === ans) {
                    setScore(prev => prev + 1)
                }
                setResult(true);
                return 0;
            }

            if (que.ans === ans) {
                e.target.classList.add("Correct")
                setLock(true);
                setScore(prev => prev + 1);
            } else {
                e.target.classList.add("Wrong")
                setLock(true);
                op_Array[que.ans - 1].current.classList.add("Correct")
            }
        }
    }



    const getNewQue = () => {

        if (lock === true) {

            setIndex(prev => prev + 1);
            setQue(data[index + 1]);
            setLock(false);
            op_Array.map((op) => {
                op.current.classList.remove("Wrong");
                op.current.classList.remove("Correct");
                return null;
            })

        }
    }



    return (


        <div className='container'>

            {result ? <>


                <div className="final-score">

                    <h1>CONGRATS🙌🎉</h1>
                    <h3>Your final score is {score}</h3>
                </div>

            </> : <>
                <h1>Quiz App</h1>
                <hr />
                <h2>{index + 1}. {que.question}</h2>
                <ul>
                    <li ref={option1} onClick={(e) => checkAns(e, 1)}>{que.option1}</li>
                    <li ref={option2} onClick={(e) => checkAns(e, 2)}>{que.option2}</li>
                    <li ref={option3} onClick={(e) => checkAns(e, 3)}>{que.option3}</li>
                    <li ref={option4} onClick={(e) => checkAns(e, 4)}>{que.option4}</li>
                </ul>
                <button className='btn' onClick={getNewQue}>Next</button>
                <div className="index">{index + 1} of {data.length} Questions</div>
                <div className="index"> YOUR SCORE IS {score}</div>
            </>}

        </div>
    )
}

export default Quiz;