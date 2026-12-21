import { Phone, Mail,MapPinned   } from 'lucide-react';
import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getsocialmedia } from '@/utils/utilFns';
import links from '@/utils/globalinks';
import Image from 'next/image';
import { useRouter } from 'next/router';

export default function Footer({slug, contacts, about, location, colors}){
    const queryClient = useQueryClient()
    const bgcolor = colors.length >= 1 ? colors[0].hex_value : null;
    const textcolor = colors.length >= 1 ? colors[1].hex_value : null;
    const emails = contacts === null ? '' : contacts[0].emails;
    const numbers = contacts === null ? '' : contacts[0].numbers;

    const {data:socials, isPending, isLoading, isError, error} = useQuery({
        queryKey:['socialmedia'], 
        queryFn:getsocialmedia,
        initialData:()=>{
            return queryClient.getQueryData(['socialmedia']);
        }
    });

    return(
        <>
            <footer className="border-t border-slate-200 py-8">
            <div className="mx-auto">
                <div className="lg:flex">
                    <div className="w-full lg:w-2/5">
                        <a href="#" className="py-4 text-sm font-semibold font-title uppercase text-gray-900">About Us</a>
                        <p className="max-w-sm mt-2 text-gray-500 font-text">{about}</p>
                    </div>
                    <div className="mt-6 lg:mt-0 lg:flex-1">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2">
                            <div>
                                <h3 class="text-gray-700 uppercase font-title">Get In Touch</h3>
                                <span class="block mt-2 text-sm text-gray-600 hover:underline">
                                    <span className="flex items-start gap-2">
                                        <Phone strokeWidth={1} size={20} />
                                        <div>
                                            <small className="text-xs font-semibold uppercase text-gray-900">Phone Numbers</small>
                                            <p className="flex flex-col">
                                                {numbers && numbers.map((number, i)=>(
                                                    <span key={i}>{number}</span>
                                                ))}
                                            </p>
                                        </div>
                                    </span>
                                    
                                </span>
                                <span className="block mt-2 text-sm text-gray-600 py-2 hover:underline">
                                    <span className="flex items-start gap-2">
                                        <Mail strokeWidth={1} size={20} />
                                        <div>
                                            <small className="text-xs font-semibold uppercase text-gray-900">Email Address</small>
                                            <p className="flex flex-col">
                                                {emails && emails.map((email, i)=>(
                                                    <span key={i}>{email}</span>
                                                ))}
                                            </p>
                                        </div>
                                    </span>
                                    
                                </span>
                                <span class="block mt-2 text-sm text-gray-600 py-2 hover:underline">
                                    <span className="flex items-start gap-2">
                                        <MapPinned strokeWidth={1} size={20}/>
                                        <div>
                                            <small className="text-xs font-semibold uppercase text-gray-900">Our Location</small>
                                            <span className="block">{location}</span>
                                        </div>
                                    </span>
                                    
                                </span>
                            </div>
                            <div className="py-2">
                                    <h3 class="text-gray-700 uppercase font-title">Follow Us</h3>
                                    {socials && <ul className="flex items-center gap-4 py-2">
                                        {socials.map((item)=>(
                                            <li key={item.id}>
                                               <a href={item.link} target="_blank">
                                                    <Image src={links.IMG_URL + item.logo} height={30} width={30} alt={item.name} />
                                               </a>
                                            </li>
                                        ))}
                                    </ul>}
                            </div>
                        </div>
                    </div>
                </div>
                <hr className="h-px my-6 bg-gray-200 border-none dark:bg-gray-700" />
                <div className="flex items-center gap-2 justify-between">
                    <p className="text-gray-500 font-text">© 2024 {slug} - All rights reserved</p>
                    <p className="text-gray-500 font-text">Powered by <Link href="/" className="text-rose-900 text-sm font-text">Disqav</Link></p>
                </div>
            </div>
            
        </footer>
        </>
    )
}