

function HeroSection(){

    return(
        <>
          <div id="hero-section">
            <div id="detail">
                <h2>
                    Welcome to My website!
                </h2>
                <p id="para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos repellendus, accusamus possimus eius sit praesentium distinctio vitae, corporis assumenda ipsa libero et maiores saepe itaque numquam a? Eos sit minima enim repellat. Pariatur dignissimos minus, modi sint provident illum expedita rem. Exercitationem corrupti eaque minima similique obcaecati iste, nobis nostrum?</p>
                <div style={{display:'flex', alignItems:'center'}}>
                     <button className="btn-org">
                    Sign up
                    </button>
                    <button className="btn-org-2">
                        Login
                    </button>
                </div>
               

            </div>
            <div id="img">
                {/* <img src={IMG} alt="my img" /> */}
            </div>
          </div>
        </>
    )
}

export default HeroSection;