const Modal=({show,item,onClose})=>{
    if(!show)
    {
        return null;
    }
    let bookid=item?.volumeInfo.imageLinks && item?.volumeInfo.imageLinks.smallThumbnail;
    return(
        <>
            <div className="overlay">
                <div className="overlay-inner">
                    <button className="close" onClick={onClose}><i class="fas fa-times"></i></button>
                        <img src={bookid} alt="" />
                            <h2>{item?.volumeInfo.title}</h2>
                            <h3>{item?.volumeInfo.authors}</h3>
                            <h4>{item?.volumeInfo.publisher}<span>{item?.volumeInfo.publishedDate}</span></h4><br/>
                            <a href={item?.volumeInfo.previewLink}><button>More</button></a>
                    <h4>{item?.volumeInfo.description}</h4>
                </div>
            </div>
        </>
    )
}
export default Modal;