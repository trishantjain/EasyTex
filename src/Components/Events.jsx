import React from 'react'

const Card = (props) => {
    return (


        <div className="max-w-sm rounded overflow-hidden shadow-lg">
            <img className="w-40 h-40" src="/img/card-top.jpg" alt="Sunset in the mountains" />
            <div className="px-6 py-4">
                <div className="font-bold text-xl mb-6">{props.title}</div>
                <p className="text-gray-700 text-base mb-2">
                    {props.body}
                </p>
            </div>
        </div>
    )
}

export default Card;