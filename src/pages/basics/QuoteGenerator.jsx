import React, { useState } from 'react'
import Header from '../../components/header';

const quotes = [
    "React makes UI easy",
    "Learning by doing is best!",
    "Code, Debug, Repeat",
    "Stay consistent, success will definitely come."
]

const QuoteGenerator = () => {
    const [quote, setQuote] = useState(quotes[0]);

    const newQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex])
    }

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Random Quote Generator App</h1>
                <div className="row">
                    <div className="col-md-6 mb-4 mx-auto">
                        <div className="card p-4 rounded-4 shadow-lg border-0">
                            <h3 className="text-center">{quote}</h3>
                            <button className="my-2" onClick={newQuote}>New Quote</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default QuoteGenerator