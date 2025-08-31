export default function TopSpots(){
    const Data = [
        {
            img:"https://wallpaper.forfun.com/fetch/c0/c07f55bfd53ee0f286b681a0d7c7d4ee.jpeg?h=900&r=0.5",
            alt:"Taj Mahal"
        },
        {
            img:"https://wallpaper.forfun.com/fetch/2f/2f00b1e3bec92001dc7e7a2713221474.jpeg?h=900&r=0.5",
            alt:"Nepal"
        },
        {
            img:"https://wallpaper.forfun.com/fetch/49/498a720bde370bba2a98d6b1da28b481.jpeg?h=900&r=0.5",
            alt:"Jaipur"
        }
    ]
    return <div className="TopSpotsContainer1">
        <h1>Must-Visit Locations</h1>
        <h4>Discover the World's Top Destinations</h4>
        <div className="TopSpotsContainer2">
            {
                Data.map((value,index)=>{
                    return <img key={index} src={value.img} alt={value.alt}/>
                })
            }
        </div>
    </div>
}