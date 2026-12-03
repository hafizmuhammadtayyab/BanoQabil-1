import Card from './Card.jsx'

export default function CardData(){
    return(
        <>
            <h2 className="courses"><i>Courses</i></h2>
            <div className="card-app ">
                
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                {/* Card 4 */}
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                {/* Card 4 */}
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
                <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
                {/* Card 4 */}
            </div>
        </>
    )

}