export default function Deals(){
    const Data = [
        {
            Img:"https://images.pexels.com/photos/3224533/pexels-photo-3224533.jpeg?cs=srgb&dl=pexels-bhavitya-3224533.jpg&fm=jpg",
            Title:"Taj Mahal Tour",
            Detail:"The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor, Shah Jahan (reigned from 1628 to 1658), to house the tomb of his favourite wife, Mumtaz Mahal.",
            Price: "₹10,999"
        },
        {
            Img:"https://t3.ftcdn.net/jpg/04/54/95/42/360_F_454954235_UNfPLwwOIvzOPaCJ6W9MF1KAtdNkdAnM.jpg",
            Title:"Rishikesh Tour",
            Detail:"The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor, Shah Jahan (reigned from 1628 to 1658), to house the tomb of his favourite wife, Mumtaz Mahal.",
            Price: "₹11,999"
        },
        {
            Img:"https://w0.peakpx.com/wallpaper/646/606/HD-wallpaper-ladakh-roads-winter.jpg",
            Title:"Ladakh Tour",
            Detail:"The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor, Shah Jahan (reigned from 1628 to 1658), to house the tomb of his favourite wife, Mumtaz Mahal.",
            Price: "₹12,999"
        }
    ]
    return (
        <div className="DealsContainer">
            <h1>Highlight Deals</h1>
            <h4>Lets Us Match With Your Ideal Trip!</h4>
            <div className="DealImageContainer1">
                   {
                    Data.map((value,index)=>{
                        return (
                        <div className="DealImageContainer2">
                           <img src={value.Img} alt="" />
                           <h3>{value.Title}</h3>
                           <p className="DealP">{value.Detail}</p>
                           <p><button>Book Now</button><span>{value.Price}</span></p>
                        </div>
                        )
                    })
                   }
            </div>
        </div>
    )
}