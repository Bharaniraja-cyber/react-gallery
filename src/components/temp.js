import images from "./image";
import Gallery from "./gallery";

function Animal(){
    return(
        
        <div className="gal">
            <h1>Image Gallery</h1>
            <div className="gallery"> 
                {images.map((item) => (
                <Gallery
                key={item.id}
                title={item.name}   
                img={item.img}      
                />
                ))}
            </div>
        </div>
        
    )
}

export default Animal