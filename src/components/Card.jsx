
export default function Card(props){

    return(
        <>
            
            <div className="card">
                <img className="card-img" src={props.pic} alt="" />
                <div className="card-data">
                   <h3 className="card-title">{props.title}</h3>
                    <p  className="card-detail">{props.description}</p> 
                </div>
                
            </div>
        </>
    )

}