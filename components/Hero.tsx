import Image from "next/image"; 
import Link from "next/link";

export default function Hero() {
    return(
        <section className="relative w-full h-[600px] flex items-center justify-center text-center">
            <div className="absolute inset-0 flex items-center justify-center">
                <Image
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1920&auto=format&fit=crop"
                    alt="Hero Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 px-4 space-y-6 bg-white/30 py-12 px-12 rounded-3xl">
                    <h1 className="text-4-xl md:text-6xl font-bold leading-tight text-white">
                        Hayalperest Olmayan ama <br />
                        <span className="text-blue-200">Hayal Kuran Gençler!</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                        Genç İHH ATOM, ümmetin sesi olma idealini teknoloji ve akademiyle yükselten gençlerin hareketidir.
                    </p>

                    <div className="pt-4">
                        <Link
                        href="https://ihh.org.tr/basvuru/ATOMTeknolojitak%C4%B1m%C4%B1"
                        className="bg-primary -600 hover:bg-primary -700 text-white text-lg font-semibold px-8 py-4 rounded-full transation-all shadow-lg hover:shadow-blue-500/30"
                        >
                            Gönüllü Ol
                        </Link>
                    </div>
                </div>
            </div>

        </section>
    )
}