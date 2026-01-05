

function Gallery(props){
    return(
        
        
            <div className="pic_cont">
                <div className="pic">
                    <img src={props.img} alt="" />
                    <h2>{props.title}</h2>
                </div>
            </div>
        
        
    )
}



export default Gallery