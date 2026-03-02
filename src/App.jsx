import React from "react";

const App = () => {
  return (
    <div className="font-sans text-primary-800 bg-primary-50 min-h-screen selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-primary-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-800 text-accent flex items-center justify-center rounded-lg font-headings font-bold text-xl shadow-sm">
                SO
              </div>
              <span className="font-headings font-semibold text-xl tracking-tight text-primary-900">
                โครงการบ้าน <span className="text-accent">สานนท์</span>
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#overview"
                className="text-primary-600 hover:text-primary-900 font-medium transition-colors"
              >
                ภาพรวม
              </a>
              <a
                href="#details"
                className="text-primary-600 hover:text-primary-900 font-medium transition-colors"
              >
                รายละเอียด
              </a>
              <a
                href="#plans"
                className="text-primary-600 hover:text-primary-900 font-medium transition-colors"
              >
                แบบแปลน
              </a>
              <a
                href="#contact"
                className="px-6 py-2.5 bg-primary-800 text-white font-medium rounded-full hover:bg-primary-900 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                ติดต่อสอบถาม
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* We use an elegant placeholder until the user provides photos */}
          <div className="absolute inset-0 bg-primary-900/60 mix-blend-multiply z-10" />
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
            alt="Modern House Project"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-accent/90 text-white text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm shadow-sm animate-fade-in-up">
            โครงการใหม่
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headings font-bold text-white leading-tight mb-8 drop-shadow-lg">
            บ้านพักอาศัย ค.ส.ล.{" "}
            <span className="text-accent-light block mt-2">
              1 ชั้น สไตล์โมเดิร์น
            </span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-primary-50 max-w-3xl mx-auto font-light drop-shadow mb-10">
            ออกแบบด้วยความใส่ใจในทุกรายละเอียด
            เพื่อพื้นที่ชีวิตที่ลงตัวสำหรับคุณและครอบครัว
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#details"
              className="px-8 py-4 bg-accent text-white font-semibold rounded-full hover:bg-accent-light transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
            >
              ดูรายละเอียดโครงการ
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 text-white backdrop-blur-md border border-white/30 font-semibold rounded-full hover:bg-white/20 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
            >
              นัดหมายเข้าชม
            </a>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section id="overview" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">
                About The Project
              </h2>
              <h3 className="text-3xl md:text-4xl font-headings font-bold text-primary-900 mb-6">
                สถานที่ก่อสร้างโครงการ
              </h3>
              <p className="text-lg text-primary-600 mb-8 leading-relaxed">
                โครงการตั้งอยู่ในทำเลที่เงียบสงบและเดินทางสะดวก
                เหมาะสำหรับการพักอาศัย
                ตัวบ้านถูกออกแบบมาให้ตอบโจทย์การใช้ชีวิตยุคใหม่
                ด้วยโครงสร้างคอนกรีตเสริมเหล็กที่แข็งแรงทนทาน
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary-50 text-accent rounded-xl flex items-center justify-center">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="ml-5">
                    <h4 className="text-xl font-bold text-primary-900">
                      ที่ตั้ง
                    </h4>
                    <p className="mt-2 text-primary-600">
                      ต.บางเตย อ.สามโคก จ.ปทุมธานี
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary-50 text-accent rounded-xl flex items-center justify-center">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  <div className="ml-5">
                    <h4 className="text-xl font-bold text-primary-900">
                      เจ้าของโครงการ
                    </h4>
                    <p className="mt-2 text-primary-600">นายสานนท์ แก้วอบเชย</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop"
                alt="House Detail"
                className="rounded-3xl shadow-xl w-full object-cover h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Plans Structure */}
      <section id="plans" className="py-24 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">
              Comprehensive Design
            </h2>
            <h3 className="text-3xl md:text-4xl font-headings font-bold text-primary-900 mb-6">
              แบบแปลนที่ได้มาตรฐาน
            </h3>
            <p className="text-lg text-primary-600">
              ทุกองค์ประกอบของบ้านผ่านการออกแบบและคำนวณโดยวิศวกรและสถาปนิกผู้เชี่ยวชาญ
              (FOR CONSTRUCTION มกราคม 2568)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "แบบสถาปัตยกรรม",
                desc: "ดีไซน์เรียบหรู ทันสมัย เน้นประโยชน์ใช้สอย แสงและลมธรรมชาติ",
                icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
              },
              {
                title: "แบบโครงสร้าง",
                desc: "มั่นคง ปลอดภัย ด้วยการเสริมเหล็กและคอนกรีตที่ได้มาตรฐาน",
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
              },
              {
                title: "แบบสุขาภิบาล",
                desc: "ระบบน้ำดีและน้ำเสียที่ถูกสุขลักษณะ หมดปัญหากวนใจ",
                icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
              },
              {
                title: "แบบไฟฟ้า",
                desc: "ระบบไฟฟ้าและแสงสว่างที่ปลอดภัย ออกแบบรองรับการใช้งาน",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-primary-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={plan.icon}
                    ></path>
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-primary-900 mb-3">
                  {plan.title}
                </h4>
                <p className="text-primary-600 leading-relaxed">{plan.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-primary-800 pb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-accent text-white flex items-center justify-center rounded-lg font-headings font-bold text-xl">
                  SO
                </div>
                <span className="font-headings font-bold text-2xl tracking-tight text-white">
                  โครงการบ้าน <span className="text-accent">สานนท์</span>
                </span>
              </div>
              <p className="text-primary-300 max-w-sm">
                บ้านพักอาศัยระดับพรีเมียม ตอบโจทย์ทุกการอยู่อาศัย
                ด้วยการออกแบบที่ใส่ใจเพื่อคุณ
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-lg mb-4 text-white">ลิงก์ด่วน</h4>
                <ul className="space-y-3 text-primary-300">
                  <li>
                    <a
                      href="#overview"
                      className="hover:text-accent transition-colors"
                    >
                      ที่ตั้งโครงการ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#plans"
                      className="hover:text-accent transition-colors"
                    >
                      แบบแปลนมาตรฐาน
                    </a>
                  </li>
                  <li>
                    <a
                      href="#details"
                      className="hover:text-accent transition-colors"
                    >
                      รายละเอียดวัสดุ
                    </a>
                  </li>
                </ul>
              </div>
              <div id="contact">
                <h4 className="font-bold text-lg mb-4 text-white">ติดต่อ</h4>
                <ul className="space-y-3 text-primary-300">
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      ></path>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                    </svg>
                    ต.บางเตย อ.สามโคก จ.ปทุมธานี
                  </li>
                  <li className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      ></path>
                    </svg>
                    นายสานนท์ แก้วอบเชย
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-primary-400 text-sm">
            <p>
              &copy; {new Date().getFullYear()} โครงการบ้านสานนท์.
              สงวนลิขสิทธิ์.
            </p>
            <p>ออกแบบสำหรับพักอาศัย 1 ชั้น ค.ส.ล.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
