import Image from "next/image"


export default function Projects() {
    return (
        <section id="project">
            <div className="relative flex items-end px-40 h-[50vh]">

                <Image 
                    src={'/images/projects.jpg'}
                    className="object-cover "
                    alt="project-image z-0"
                    fill
                />

                {/* Overlay */}
                <div className="absolute left-0 bottom w-full h-[40%] bg-linear-to-t from-neutral-950 to-transparent z-10"/>


                <div className="z-10 text-white py-10 max-w-[45%]">
                    <h1>OUR PROJECTS</h1>
                    <p className="text-neutral-200">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Integer ac eros eu justo eleifend gravida non at lectus. Donec tempus justo vitae lacus dapibus, et tincidunt eros sagittis.</p>
                </div>
            </div>

            <main>
                <div>

                </div>
            </main>
        </section>
    )
}