export default function Home({value}){
    return (
        <div className="homeContainer">
           <div className="homeValue1">
            <h3>Explore</h3>
            <h1>The World.</h1>
            <p>With us.</p>
           </div> 

           <div className="homeInput">
            <div className="homeInput1">
            {
                value.map((val,index)=>{
                    return (
                    <div className="homeValue2">
                      {/* <span><img src="" alt="" />{val.url}</span> */}
                      <p>{val.url}</p>
                      <input type="text" placeholder={val.pHolder} />
                     </div>
                    )
                })
            }
            </div>
            <button>Explore</button>
           </div>
        </div>
    )
}