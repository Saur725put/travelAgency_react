
export default function Testimonial(){
    const Data = [
        {
            starRating:"⭐⭐⭐⭐⭐",
            feedback:"My trip to Bali was incredible! The pristine beaches, vibrant culture, and friendly locals made it an unforgettable experience. The accommodations were top-notch, and the guided tours provided an in-depth look at the island's history and traditions. I can't wait to visit again!",
            img:"https://i.pinimg.com/736x/3b/92/35/3b9235b902cab472f8a8137debb5a27e.jpg",
            name:"Mayank",
            prffe:"IAS"
        },
        {
            starRating:"⭐⭐⭐",
            feedback:"My weekend in Paris was enjoyable, though a bit hectic. The city is beautiful, and the food is amazing, but the crowds at major tourist spots like the Eiffel Tower and the Louvre made it hard to fully appreciate them. Next time, I might visit during the off-season to have a more relaxed experience.",
            img:"https://i.pinimg.com/originals/ee/42/8c/ee428c8a7001449c55c471118b593849.jpg",
            name:"Rahul",
            prffe:"Engineer"
        },
        {
            starRating:"⭐⭐",
            feedback:"Unfortunately, my trip to New York City didn't go as planned. The hotel I booked was not as advertised—small rooms and unclean conditions. The weather was also uncooperative, with constant rain making it difficult to explore. Despite this, I still managed to see a few landmarks, but overall, the trip was disappointing",
            img:"https://img.freepik.com/premium-photo/2d-illustration-photographer-camera-man-male-cartoon-flat-style-simple-logo-badge-generative-ai_159242-27803.jpg",
            name:"Piyush",
            prffe:"Bank Manager"
        }
    ]
    return (
        <div className="TCon1">
            <h2>Our customer Reviews</h2>
            <div className="TCon2">
                {
                    Data.map((value,index)=>{
                        return (
                            <div className="TCon3">
                            <p className="star">{value.starRating}</p>
                            <p className="feedback">{value.feedback}</p>
                            <div className="TInner1">
                                <img src={value.img} alt="" />
                                <div className="TInner2">
                                    <p className="name">{value.name}</p>
                                    <p className="prof">{value.prffe}</p>
                                </div>
                            </div>
                        </div>
                        )
                    })
                }
            </div>
        </div>
    )
}