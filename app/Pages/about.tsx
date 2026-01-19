import { title } from "process"



export default function About() {

    const stats = [
        {
            title : 'Years of Experience',
            number : '28'
        }, 
             {
            title : 'Projects Completed',
            number : '50'
        },      {
            title : 'Clients Served',
            number : '64'
        },      {
            title : 'Approval Rate',
            number : '99%'
        }, 
    ]

    const list = [
        {
            title : 'Excellence',
            desc : 'We deliver excellent service by continuously improving our expert knowledge and skills.'
        },
            {
            title : 'Ethnics',
            desc : 'We foster strong intrinsic values and pledge to conduct all business ethically.'
        },
            {
            title : 'Service',
            desc : 'We conquer architectural and engineering complexities with innovative, efficient and on-time solutions.'
        },
            {
            title : 'Integrity',
            desc : 'We commit to always be honest, consistent and transparent.'
        },
            {
            title : 'Trust',
            desc : 'We commit to always be honest, consistent and transparent.'
        }
    ]

    return (
        <>
            <section id="about" className="relative h-screen flex items-center px-40 justify-between">
                <div className="flex-1 max-w-[40%]">
                    <h1 className="text-6xl text-white mb-5">About Us</h1>
                    <p className="text-neutral-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sagittis, eros vel sollicitudin faucibus, turpis mauris ultricies ex, vel ultricies orci risus at nisl. Integer nec erat non justo viverra malesuada. Quisque vitae enim vitae lectus cursus dignissim vel vitae libero. Proin vestibulum purus sed ex tincidunt volutpat. Sed mattis nisl vel metus pharetra viverra. Donec malesuada eros vel sapien consequat dignissim. Cras tincidunt, metus sed blandit vehicula, magna lorem malesuada ante, vel volutpat neque erat sit amet eros. Phasellus posuere sagittis nisl, non tempus purus bibendum a. Nulla facilisi. Aenean feugiat, metus vitae luctus tincidunt, justo ipsum tempor nulla, sed faucibus ligula urna sit amet nisi. Sed varius malesuada leo in efficitur.</p>
                </div>

          <div className="flex-1 grid grid-cols-2 grid-rows-2 max-w-[35%] aspect-square">
                {stats.map((item, i) => (
                    <div
                    key={i}
                    className={`
                        p-6 flex flex-col justify-between
                        ${i % 2 === 0 ? "border-r border-white" : ""}
                        ${i < 2 ? "border-b border-white" : ""}
                    `}
                    >
                    <h3 className="text-neutral-400 text-lg">{item.title}</h3>
                    <p className="text-8xl text-white self-end">{item.number}</p>
                    </div>
                ))}
            </div>

            </section>



            <section id="quality-pledge" className="flex h-screen">

                <div className="flex flex-1 border w-full">hey</div>

                <div className="flex flex-1 w-full flex-col justify-center items-center">
                    <h2 className="text-white text-4xl mb-3">Our Commitment TO Quality</h2>
                    <p className="text-neutral-300 mb-5 max-w-[380px] text-center">Our quality pledge logo reminds us of our commitment to:</p>

                    <div className="flex flex-col gap-2.5">
                        {
                            list.map((item,i) => (
                                <div key={i} className="card group bg-neutral-950 p-5 rounded-lg border border-neutral-800 max-w-150 hover:-translate-x-2 transition-all">
                                    <h3 className="text-white text-2xl mb-2.5 group-hover:text-neutral-950 transition-all">{item.title}</h3>
                                    <p className="text-neutral-400  group-hover:text-neutral-950 transition-all">{item.desc}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
               
            </section>
        </>
    )
}