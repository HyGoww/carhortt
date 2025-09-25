const Video = () => {

    return (
        <div className="w-full relative">
            <div className="">
                <video
                    src="video.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-auto"
                >
                    Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 text-xl md:text-4xl xl:text-8xl text-shadow-lg text-zinc-100 font-bold flex flex-col justify-center items-center bg-gradient-to-b from-transparent to-black/90">
                    <h1>Carhortt, an greatful history</h1>
                    <div className="w-[50%]">
                        <p className="text-lg font-normal mt-4 text-center">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>
                    
                </div>
            </div>

        </div>
    )

}

export default Video;