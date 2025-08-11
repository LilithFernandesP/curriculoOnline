import React from 'react'

const More = async () => {
    const res = await fetch(`http://localhost:3000/api`)
    const repositories = await res.json();
    console.log(repositories);
    return (
        <div>

        </div>
    )
}
export default More
