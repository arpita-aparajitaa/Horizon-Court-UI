import React from 'react'
import cardImage from "../assets/cardImage.avif"
const Section3 = () => {
    return (
        <div className='cards'>
            <div className="card card1">
                <button>hello</button>
                <p>Professional hard courts with tournament-grade lighting & climate control -play in perfect conditions, in any season.</p>
                <div className="game-mode">
                    <div className="toggle">
                        <div className="toggle-circle">
                            <div className="toggle-circle2"></div>
                        </div>
                    </div>

                    <span className="game-text">Game mode</span>
                </div>
            </div>
            <div className="card card2">
                <img src={cardImage} alt="" />
                <button className='icon-btn'>Private & Group Lessons</button>
            </div>
            <div className='card card3'>
                <h1>100+</h1>
                <div className="text">
                    <h2>Pro Coaches</h2>
                    <p>Certified professionals ready to boost your game from first serve to tournment level.</p>
                </div>
                <div className="levels">
                    <div className="level">
                        <p>Beginner</p>
                        <div className="points">
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                        </div>
                        <p className='count'>55</p>
                    </div>
                    <div className="level">
                        <p>Intermediate</p>
                        <div className="points">
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                            <div className="point"></div>
                        </div>
                        <p className='count'>40</p>
                    </div>
                    <div className="level">
                        <p>Advanced</p>
                        <div className="points">
                           <div className="point"></div>
                           <div className="point"></div>
                           <div className="point"></div>
                           <div className="point"></div>
                           <div className="point"></div>
                           <div className="point"></div>
                           <div className="point"></div>
                        </div>
                        <p className='count'>35</p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Section3
