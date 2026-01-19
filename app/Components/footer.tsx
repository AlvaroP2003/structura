import Link from "next/link";
import { Github, Linkedin, Phone} from "lucide-react";

export default function Footer() {
    
  const links = [
    { text: 'Home', href: '/' },
    { text: 'About', href: '/about' },
    { text: 'Projects', href: '/projects' },
    { text: 'Services', href: '/services' },
    { text: 'Staff', href: '/staff' },
    { text: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    {
        icon : Github,
        href : 'https://github.com/AlvaroP2003'
    },
    {
        icon : Linkedin,
        href : 'https://www.linkedin.com/in/alvaro-placido-226887206/'
    },
    {
        icon : Phone,
        href : 'https://wa.me/27658135441'
    },
  ]

    return (
        <footer className="flex flex-col justify-between h-[50vh] px-20 py-10">

            <div className="flex justify-between">
                <div className="max-w-[40%]">
                                <div>
                                    <h3 className="text-white text-4xl mb-1">Structura</h3>
                                    <p className="text-neutral-300 text-xl mb-2.5">Consulting Engineers</p>
                                </div>

                                <p className="text-neutral-400 text-sm mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Integer ac eros eu justo eleifend gravida non at lectus. Donec tempus justo vitae lacus dapibus, et tincidunt eros sagittis.</p>

                                <div className="flex gap-2">
                                    {
                                        socialLinks.map((link,i) => (
                                            <div key={i} className="text-white">
                                                <link.icon strokeWidth={1}/>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>

                            <div>
                                <ul className="flex gap-10 text-neutral-400">
                                    {
                                        links.map((link,i) => (
                                            <Link key={i} href={link.href} className="hover:text-neutral-200 transition-all">
                                                {link.text}
                                            </Link>
                                        ))
                                    }
                                </ul>
                            </div>
            </div>
           

            <div className="flex justify-between border-t border-neutral-500  text-neutral-500 pt-10">
                <p>© 2026 Your Company Name. All rights reserved.</p>

                <div className="flex gap-10">
                    <p>Terms and Services</p>
                    <p>Privacy Policy</p>
                </div>
            </div>
        </footer>
    )
}