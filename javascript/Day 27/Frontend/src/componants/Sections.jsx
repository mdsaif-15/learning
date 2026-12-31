import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'

const Sections = ({ data }) => {
    return (
        <>
            <section>
                <h1> section 1</h1>
                <Section1 />
            </section>
            <section>
                <h1>Section 2</h1>
                <Section2 data={data} />
            </section>
        </>
    )
}

export default Sections