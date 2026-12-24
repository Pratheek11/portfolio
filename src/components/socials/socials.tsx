import Image from 'next/image';
import { Tooltip } from 'primereact/tooltip';

export default function Socials() {
    return (
        <header className="flex h-full w-full items-center justify-between border-b border-[#e1e5de] px-5 md:px-10">
            <div className="flex items-center gap-3">
                <div className="relative h-[38px] w-[38px] shrink-0 overflow-hidden rounded-full">
                    <Image
                        src="/dp.jpg"
                        alt="Pratheek Achar"
                        fill
                        sizes="38px"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h1 className="whitespace-nowrap text-sm font-semibold text-[#17231d]">Pratheek Achar</h1>
                    <p className="text-xs text-[#748078]">Software developer</p>
                </div>
            </div>
            <div aria-label="Open to opportunities" className="flex items-center gap-2 text-xs font-medium text-[#526356]">
                <span className="h-2 w-2 rounded-full bg-[#71a985]" />
                <span className="hidden sm:inline">Open to opportunities</span>
            </div>
        </header>
    )
}