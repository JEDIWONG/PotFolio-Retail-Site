

const HomeVideoPromoSection = ()=>{
    return(
        <>
            <div className="flex flex-col mx-10 my-10">
                 <div className="flex flex-col text-center"> 
                    <h1 className="text-[68px] font-bold">High Quality Flora And Curated Products</h1>
                    <p className="text-gray-400 text-lg">We offer vast variety of products that put quality ahead of quantity.</p>
                 </div>

                 <div className="mt-10 rounded-2xl overflow-hidden shadow-lg w-[70%] self-center">
                    <video
                        src="/videos/plant_promo.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-[350px] object-cover"
                    />
                </div>
            </div>
        </>
    ); 

}

export default  HomeVideoPromoSection; 