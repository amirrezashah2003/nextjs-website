import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaTelegram, FaLinkedin, FaGithub } from 'react-icons/fa';

function Footer() {
  return (
    <footer
      className="
        relative overflow-hidden
        backdrop-blur-2xl
        bg-white/55 in-[.dark]:bg-[#0d0b14]/70
        border-t border-white/60 in-[.dark]:border-white/10
        shadow-[0_-10px_35px_rgba(70,45,120,0.05),inset_0_1px_0_rgba(255,255,255,0.7)]
        in-[.dark]:shadow-[0_-10px_35px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]
        transition-colors duration-300
      "
    >
      {/* خط هایلایت نوری و گرادیانی در بالاترین لبه فوتر */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 in-[.dark]:via-violet-400/30 to-transparent"
      />

      <div className="container mx-auto px-4 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* ستون اول: درباره ما */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 p-1 rounded-xl bg-white/50 in-[.dark]:bg-white/5 border border-white/60 in-[.dark]:border-white/10 shadow-sm backdrop-blur-md">
                <Image 
                  src="/logo/amir-logo.png"
                  alt="amir logo"
                  fill
                  className="object-contain p-1"
                />
              </div> 
              <h2 className="text-xl font-black tracking-tight text-gray-900 in-[.dark]:text-white">
                فروشگاه امیررضا
              </h2>
            </div>
            <p className="text-sm leading-6 text-gray-600 in-[.dark]:text-gray-300">
              تخصص ما در ارائه به‌روزترین لپ‌تاپ‌ها و گوشی‌های هوشمند با ضمانت اصالت کالا و بهترین قیمت در بازار است.
            </p>
          </div>

          {/* ستون دوم: دسترسی سریع */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 in-[.dark]:text-white flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-primary" />
              دسترسی سریع
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 in-[.dark]:text-gray-300">
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary-hover transition-colors inline-flex items-center gap-1.5 hover:translate-x-[-3px] duration-200"
                >
                  <span className="text-xs text-primary">◀</span>
                  درباره من
                </Link>
              </li>
            </ul>
          </div>

          {/* ستون سوم: اطلاعات تماس */}
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 in-[.dark]:text-white flex items-center gap-2">
              <span className="w-1.5 h-4 rounded-full bg-primary" />
              تماس با ما
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 in-[.dark]:text-gray-300">
              <li className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-violet-500/10 text-primary border border-violet-500/20">
                  <FaPhone className="w-3.5 h-3.5" />
                </span>
                <span dir="ltr">09014148983</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-violet-500/10 text-primary border border-violet-500/20">
                  <FaEnvelope className="w-3.5 h-3.5" />
                </span>
                <span className="break-all">amir1382reza1382reza@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-violet-500/10 text-primary border border-violet-500/20">
                  <FaMapMarkerAlt className="w-3.5 h-3.5" />
                </span>
                <span>کرمانشاه</span>
              </li>
            </ul>
          </div>

          {/* ستون چهارم: نمادها (میکروکارت‌های شیشه‌ای) */}
          <div className="flex gap-4 items-start">
            <div className="
              relative overflow-hidden w-24 h-24 rounded-2xl
              bg-white/50 in-[.dark]:bg-white/5
              border border-white/70 in-[.dark]:border-white/10
              shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_4px_15px_rgba(0,0,0,0.05)]
              in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_20px_rgba(0,0,0,0.3)]
              backdrop-blur-md p-2 flex items-center justify-center
              hover:border-primary/50 transition-all duration-300
            ">
              <Image 
                src="https://afraa.shop/wp-content/uploads/2025/11/enamad-2.png"
                alt="enamad"
                fill
                className="object-contain p-2"
              />
            </div>

            <div className="
              relative overflow-hidden w-24 h-24 rounded-2xl
              bg-white/50 in-[.dark]:bg-white/5
              border border-white/70 in-[.dark]:border-white/10
              shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_4px_15px_rgba(0,0,0,0.05)]
              in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_20px_rgba(0,0,0,0.3)]
              backdrop-blur-md p-2 flex items-center justify-center
              hover:border-primary/50 transition-all duration-300
            ">
              <Image 
                src="https://afraa.shop/wp-content/uploads/2025/11/sabt.png"
                alt="sabt"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>

        </div>

        {/* خط کپی رایت و شبکه‌های اجتماعی */}
        <div className="
          border-t border-violet-200/50 in-[.dark]:border-white/10
          mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4
          text-sm text-gray-500 in-[.dark]:text-gray-400
        ">
          <p>© تمامی حقوق برای فروشگاه امیررضا محفوظ است.</p>

          <div className="flex gap-3 text-lg">
            <a
              href="https://t.me/amirreza2003"
              target="_blank"
              rel="noreferrer"
              className="
                p-2 rounded-xl
                bg-white/40 in-[.dark]:bg-white/5
                border border-white/60 in-[.dark]:border-white/10
                text-gray-600 in-[.dark]:text-gray-300
                hover:text-white! hover:bg-primary hover:border-primary
                transition-all duration-200 shadow-sm
              "
              aria-label="تلگرام"
            >
              <FaTelegram className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/amirreza-shahmohammadi-031425398/?isSelfProfile=true"
              target="_blank"
              rel="noreferrer"
              className="
                p-2 rounded-xl
                bg-white/40 in-[.dark]:bg-white/5
                border border-white/60 in-[.dark]:border-white/10
                text-gray-600 in-[.dark]:text-gray-300
                hover:text-white! hover:bg-primary hover:border-primary
                transition-all duration-200 shadow-sm
              "
              aria-label="لینکدین"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/amirrezashah2003"
              target="_blank"
              rel="noreferrer"
              className="
                p-2 rounded-xl
                bg-white/40 in-[.dark]:bg-white/5
                border border-white/60 in-[.dark]:border-white/10
                text-gray-600 in-[.dark]:text-gray-300 hover:text-white!
                hover:bg-primary hover:border-primary
                transition-all duration-200 shadow-sm
              "
              aria-label="گیت‌هاب"
            >
              <FaGithub className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
