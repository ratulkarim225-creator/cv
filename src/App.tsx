import React from 'react';
import { motion } from 'motion/react';
import profileImage from './assets/images/regenerated_image_1781894118755.jpg';
import { 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  User, 
  Users, 
  Calendar,
  ExternalLink,
  Award,
  Printer
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Actions (Hidden on Print) */}
        <div className="flex justify-end gap-3 print:hidden mb-4 -mt-4">
          <button 
            onClick={() => {
              const fileContent = `
                <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
                  <head>
                    <meta charset='utf-8'>
                    <title>Ratul Karim - Resume</title>
                    <style>
                      body { font-family: 'Arial', sans-serif; }
                      h1 { color: #0f172a; }
                      h2 { color: #2563eb; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; }
                      h3 { color: #0f172a; }
                      .section { margin-bottom: 20px; }
                      .company { font-weight: bold; color: #475569; }
                    </style>
                  </head>
                  <body>
                    <h1>Ratul Karim</h1>
                    <p><strong>Digital Marketer & CSE Graduate</strong></p>
                    <p>Email: ratulkarim225@gmail.com | Phone: 01858536589 | Portfolio: ratulkarim.com</p>
                    
                    <div class="section">
                      <h2>Statement of Intent</h2>
                      <p>Applying for the MSc in Digital Marketing and Analytics at South East Technological University (SETU), Carlow, Ireland.</p>
                    </div>

                    <div class="section">
                      <h2>Professional Experience</h2>
                      <h3>Digital Nomad / Freelance Digital Marketer (2 Years)</h3>
                      <p>Worked extensively with international clients and agencies, driving growth and digital presence. Collaborated on projects with notable companies including: Adstorm, Vydoraai, Reelsapps, Betalist.</p>
                      
                      <h3>Digital Marketer</h3>
                      <p class="company">Mohona | 2023 - 2024</p>
                      <p>Managed digital marketing campaigns, analytics tracking, and audience engagement strategies.</p>
                    </div>

                    <div class="section">
                      <h2>Education</h2>
                      <p><strong>B.Sc. in Computer Science & Engineering (CSE)</strong><br>Daffodil International University (2024)</p>
                      <p><strong>Higher Secondary Certificate (HSC)</strong><br>Daffodil International College (English Version) (2019)</p>
                      <p><strong>Secondary School Certificate (SSC)</strong><br>Green Field School and College (English Version) (2017)</p>
                    </div>

                    <div class="section">
                      <h2>Personal Details</h2>
                      <p>Date of Birth: Nov 7, 1998 (Age 27)</p>
                      <p>Height: 5'6" | Nationality: Bangladeshi | Religion: Islam</p>
                      <p>Marital Status: Unmarried</p>
                      <p>Address: 6 no west monipur, Mirpur-2 Dhaka-1216 | Home District: Patuakhali</p>
                    </div>

                    <div class="section">
                      <h2>Family Background</h2>
                      <p><strong>Father:</strong> Md. Rejaul Karim (Head of Institutional Business, Techno Drugs Pharmaceuticals Ltd. Master's from Dhaka University)</p>
                      <p><strong>Mother:</strong> Afroza Khatun (Housewife. Master's Degree)</p>
                      <p><strong>Brother:</strong> Rafat Karim (IT & Commercial Head at Biogene Group Ltd. M.Sc. CSE, Daffodil University)</p>
                      <p><strong>Sister-in-law:</strong> Maksuda Mila (Former Employee, Drug International. B.Sc. CSE, Daffodil University)</p>
                    </div>
                  </body>
                </html>
              `;
              const blob = new Blob([fileContent], { type: 'application/msword' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = 'Ratul_Karim_Application_Doc.doc';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg shadow-sm transition-colors font-medium text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15.5 1.5 2 1.5-2"/><path d="M10.5 11.5v6"/></svg>
            Download DOC
          </button>
        </div>

        {/* Header Section */}
        <FadeIn>
          <header className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center gap-8">
            <div className="h-32 w-32 rounded-full bg-slate-100 border-4 border-white shadow-md overflow-hidden shrink-0 flex items-center justify-center relative">
              <img 
                src={profileImage} 
                alt="Ratul Karim"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2394a3b8"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`;
                }}
              />
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">Ratul Karim</h1>
                <p className="text-xl text-blue-600 font-medium mt-2">Digital Marketer & CSE Graduate</p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-600 text-sm">
                <a href="mailto:ratulkarim225@gmail.com" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <Mail size={16} /> ratulkarim225@gmail.com
                </a>
                <a href="tel:01858536589" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <Phone size={16} /> 01858536589
                </a>
                <a href="https://ratulkarim.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <Globe size={16} /> ratulkarim.com
                </a>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} /> Mirpur-2, Dhaka
                </span>
              </div>
            </div>
          </header>
        </FadeIn>

        {/* Academic Objective (Highlighted) */}
        <FadeIn delay={0.1}>
          <section className="bg-blue-600 text-white rounded-2xl p-8 shadow-md">
            <div className="flex items-start gap-4">
              <Award className="w-8 h-8 shrink-0 text-blue-200 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Statement of Intent</h2>
                <p className="text-blue-50 leading-relaxed text-lg">
                  Applying for the <strong className="text-white">MSc in Digital Marketing and Analytics</strong> at <strong className="text-white">South East Technological University (SETU)</strong>, Carlow, Ireland.
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Column (Experience & Education) */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Experience */}
            <FadeIn delay={0.2}>
              <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="text-blue-600" />
                  <h2 className="text-2xl font-bold">Professional Experience</h2>
                </div>
                
                <div className="space-y-8">
                  <div className="relative pl-6 border-l-2 border-slate-200">
                    <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                    <h3 className="text-lg font-bold text-slate-900">Digital Nomad / Freelance Digital Marketer</h3>
                    <p className="text-blue-600 font-medium text-sm mb-2">Global | 2 Years Experience</p>
                    <p className="text-slate-600 mb-3">
                      Worked extensively with international clients and agencies, driving growth and digital presence. 
                      Collaborated on projects with notable companies including:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {['Adstorm', 'Vydoraai', 'Reelsapps', 'Betalist'].map((company) => (
                        <span key={company} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative pl-6 border-l-2 border-slate-200">
                    <div className="absolute w-3 h-3 bg-slate-300 rounded-full -left-[7px] top-1.5 ring-4 ring-white"></div>
                    <h3 className="text-lg font-bold text-slate-900">Digital Marketer</h3>
                    <p className="text-slate-500 font-medium text-sm mb-2">Mohona | 2023 – 2024</p>
                    <p className="text-slate-600">
                      Managed digital marketing campaigns, analytics tracking, and audience engagement strategies.
                    </p>
                  </div>
                </div>
              </section>
            </FadeIn>

            {/* Education */}
            <FadeIn delay={0.3}>
              <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="text-blue-600" />
                  <h2 className="text-2xl font-bold">Education</h2>
                </div>

                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">B.Sc. in Computer Science & Engineering (CSE)</h3>
                        <p className="text-slate-600">Daffodil International University</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded border border-blue-200">2024</span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">Higher Secondary Certificate (HSC)</h3>
                        <p className="text-slate-600">Daffodil International College (English Version)</p>
                      </div>
                      <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded border border-slate-300">2019</span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-start flex-wrap gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">Secondary School Certificate (SSC)</h3>
                        <p className="text-slate-600">Green Field School and College (English Version)</p>
                      </div>
                      <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded border border-slate-300">2017</span>
                    </div>
                  </div>
                </div>
              </section>
            </FadeIn>
          </div>

          {/* Sidebar (Personal & Family) */}
          <div className="space-y-8">
            
            {/* Personal Details */}
            <FadeIn delay={0.4}>
              <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                <div className="flex items-center gap-3 mb-5">
                  <User className="text-blue-600" size={20} />
                  <h2 className="text-xl font-bold">Personal Details</h2>
                </div>
                
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Date of Birth</span>
                    <span className="font-medium text-slate-900">Nov 7, 1998</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Age</span>
                    <span className="font-medium text-slate-900">27</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Height</span>
                    <span className="font-medium text-slate-900">5'6"</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Nationality</span>
                    <span className="font-medium text-slate-900">Bangladeshi</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Religion</span>
                    <span className="font-medium text-slate-900">Islam</span>
                  </li>
                  <li className="flex justify-between pb-2 border-b border-slate-100">
                    <span className="text-slate-500">Marital Status</span>
                    <span className="font-medium text-slate-900">Unmarried</span>
                  </li>
                  <li className="flex flex-col gap-1 pt-1">
                    <span className="text-slate-500">Present Address</span>
                    <span className="font-medium text-slate-900 leading-tight">6 no west monipur, Mirpur-2 Dhaka-1216</span>
                  </li>
                  <li className="flex justify-between pt-2">
                    <span className="text-slate-500">Home District</span>
                    <span className="font-medium text-slate-900">Patuakhali</span>
                  </li>
                </ul>
              </section>
            </FadeIn>

            {/* Family Background */}
            <FadeIn delay={0.5}>
              <section className="bg-slate-800 text-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-5">
                  <Users className="text-blue-400" size={20} />
                  <h2 className="text-xl font-bold">Family Background</h2>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">Father</h4>
                    <p className="font-medium">Md. Rejaul Karim</p>
                    <p className="text-xs text-slate-300 mt-1 leading-tight">Head of Institutional Business at Techno Drugs Pharmaceuticals Ltd.</p>
                    <p className="text-xs text-blue-300 mt-1">Master's from Dhaka University</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">Mother</h4>
                    <p className="font-medium">Afroza Khatun</p>
                    <p className="text-xs text-slate-300 mt-1">Housewife</p>
                    <p className="text-xs text-blue-300 mt-1">Master's Degree</p>
                  </div>

                  <div className="pt-4 border-t border-slate-700">
                    <h4 className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">Siblings & Family</h4>
                    
                    <div className="mb-3">
                      <p className="font-medium text-sm">Rafat Karim (Brother)</p>
                      <p className="text-xs text-slate-300">IT & Commercial Head at Biogene Group Ltd.</p>
                      <p className="text-xs text-blue-300">M.Sc. CSE, Daffodil University</p>
                    </div>
                    
                    <div>
                      <p className="font-medium text-sm">Maksuda Mila (Sister-in-law)</p>
                      <p className="text-xs text-slate-300">Former Employee, Drug International (till 2025)</p>
                      <p className="text-xs text-blue-300">B.Sc. CSE, Daffodil University</p>
                    </div>
                  </div>
                </div>
              </section>
            </FadeIn>

          </div>
        </div>

        {/* Footer */}
        <FadeIn delay={0.6}>
          <footer className="text-center text-slate-500 text-sm py-8 border-t border-slate-200 mt-12">
            <p>Generated for MSc Application at SETU, Carlow, Ireland.</p>
            <p className="mt-2">
              <a href="https://ratulkarim.com" className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 transition-colors">
                View full portfolio at ratulkarim.com <ExternalLink size={14} />
              </a>
            </p>
          </footer>
        </FadeIn>

      </div>
    </div>
  );
}
