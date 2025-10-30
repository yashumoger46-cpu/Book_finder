import { useState } from "react";
import Modal from "./Modal";
const Card = ({ book }) => {

    const [show,setShow]=useState(false);
    const [bookItem,setItem]=useState();
    console.log(book)
    return (
        <>
            {
                book.map((item) => {
                    let bookid=item?.volumeInfo.imageLinks && item?.volumeInfo.imageLinks.smallThumbnail;
                    let amt=item?.saleInfo.listPrice && item?.saleInfo.listPrice.amount;
                    if(bookid!== undefined && amt !==undefined)
                    {
                        return (
                            <>
                            <div className="card" onClick={()=>{setShow(true);setItem(item)}}>
                                <img src={bookid} alt="" />
                                    <h3>{item?.volumeInfo.title}</h3>
                                    <p>&#8377;{amt}</p>

                            </div>
                              <Modal show={show} item={bookItem} onClose={()=>setShow(false)}/>
                            </>
                        );
                    }
                    return null;
                    
                })
            }

        </>
    )
}
export default Card;