import React, { useState } from 'react'
import Header from "../../components/header";

const emojis = ["😀", "😂", "😍", "🤩", "😎", "🤔", "😴", "👍", "🎉", "🔥"];

const EmojiPicker = () => {
    const [emoji, setEmoji] = useState(emojis[0]);

    const pick = () => {
        const i = Math.floor(Math.random() * emojis.length);
        setEmoji(emojis[i]);
    }

    return (
        <div>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Emoji Picker</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <h1 className="mb-3 text-center">{emoji}</h1>
                            <button onClick={pick}>Pick Random Emoji</button>
                            <hr />
                            <div className="">
                                {emojis.map((e, i) => (
                                    <button className="m-2"
                                        key={i}
                                        onClick={() => setEmoji(e)}
                                    >{e}</button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EmojiPicker