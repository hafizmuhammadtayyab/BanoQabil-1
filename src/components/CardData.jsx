import Card from './Card.jsx'

// export default function CardData(){
    
//     return(
       
//         <>
            
//                 <h2 className="courses"><i>Courses</i></h2>
//                 <div className="card-app ">
                    
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                     <Card pic="./card-1.jpg" title="HTML & CSS" description="HTML & CSS are the main components of web development." />
//                     <Card pic="./card-2.webp" title="JavaScript" description="JavaScript is the main programming language of web development." />
//                 </div> 
           

            
    

//         </>
//     )

// }
export default function CardData(){
 const arr1 = [
                {
                id: 1,
                pic: "./card-1.jpg",
                title: "JavaScript",
                detail: "JavaScript is the main programming language of web development."
                },
                {
                id: 2,
                pic: "./card-2.webp",
                title: "HTML & CSS",
                detail: "HTML & CSS are the main components of web development."
                },
                {
                id: 3,
                pic: "./card-1.jpg",
                title: "JavaScript",
                detail: "JavaScript is the main programming language of web development."
                },
                {
                id: 4,
                pic: "./card-2.webp",
                title: "HTML & CSS",
                detail: "HTML & CSS are the main components of web development."
                }
            ];
        return(
            <div id="services"> 
                <h2 className="courses"><i>Courses</i></h2>
                <div className="card-app ">
                    {
                        arr1.map((t)=>{
                        return(
                            <Card key={t.id} pic={t.pic} title={t.title} description={t.detail} />
                        ); 
                    })
                    }
                </div>
            </div>
        )
}