import RevealOnScroll from "../RevealOnScroll";

function About() {
  const administrations = [
    "Microsoft Word",
    "Microsoft Excel",
    "Microsoft PowerPoint",
  ];
  const frontEndTools = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Bulma",
    "Bootstrap",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
      itemScope
      itemType="https://schema.org/AboutPage"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2
            className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent py-3.5"
            itemProp="headline"
          >
            Tentang Saya - Profil Frontend Developer Indonesia
          </h2>

          <div
            className="rounded-xl border-white/10 border hover:-translate-y-1 transition-all"
            itemScope
            itemType="https://schema.org/Person"
          >
            <p className="text-gray-300 mb-2 mt-6" itemProp="description">
              Saya adalah seorang Frontend Developer dari Indonesia dengan
              pengalaman di bidang administrasi proyek di Wulandari Lestari dan
              Indomarco Prismatama. Saya memiliki pengalaman luas dalam
              administrasi dan pemahaman dasar desain 3D menggunakan SketchUp.
              Saat ini, saya sangat tertarik dan aktif belajar pengembangan
              Front-End untuk menciptakan antarmuka web yang menarik dan
              fungsional.
            </p>
            <p className="text-gray-300 mb-2">
              Saya bersemangat untuk menggabungkan kemampuan pemahaman desain
              visual dan ketelitian administrasi yang saya miliki dengan
              keterampilan baru dalam menciptakan pengalaman pengguna yang
              menarik, efektif, dan ramah pengguna.
            </p>
            <p className="text-gray-300 mb-6">
              Saya telah membangun pemahaman yang kuat dalam HTML, CSS, dan
              JavaScript, dan saat ini fokus mendalami React serta teknologi web
              modern lainnya sebagai Frontend Developer Indonesia. Saya memiliki
              komitmen untuk terus mengembangkan keterampilan saya dan
              mengadopsi teknologi Front-End terbaru yang relevan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-6 hover:-translate-y-1 transition-all"
                itemScope
                itemType="https://schema.org/Thing"
              >
                <h3 className="text-xl font-bold mb-4" itemProp="name">
                  Alat Administrasi
                </h3>
                <div className="flex flex-wrap gap-2">
                  {administrations.map((administration, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                      itemProp="knowsAbout"
                    >
                      {administration}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="rounded-xl p-6 hover:-translate-y-1 transition-all"
                itemScope
                itemType="https://schema.org/Thing"
              >
                <h3 className="text-xl font-bold mb-4" itemProp="name">
                  Teknologi Front-End
                </h3>
                <div className="flex flex-wrap gap-2">
                  {frontEndTools.map((frontEndTool, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                      itemProp="knowsAbout"
                    >
                      {frontEndTool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="rounded-xl p-6 border border-white/10 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">🎓 Pendidikan</h3>
                <ul
                  className="list-disc list-inside text-gray-300 space-y-2"
                  itemScope
                  itemType="https://schema.org/EducationalOccupationalCredential"
                >
                  <li itemProp="credentialCategory">
                    <strong>D3 Teknik Sipil</strong> -{" "}
                    <span itemProp="educationalLevel">
                      Universitas Negeri Jakarta
                    </span>
                  </li>

                  <li itemProp="credentialCategory">
                    <strong>IPA</strong> -{" "}
                    <span itemProp="educationalLevel">
                      SMA Negeri 53 Jakarta
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl p-6 border border-white/10 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">💼 Pengalaman Kerja</h3>
                <div
                  className="space-y-4 text-gray-300 "
                  itemScope
                  itemType="https://schema.org/OrganizationRole"
                >
                  <div itemProp="roleStatus">
                    <h4 className="text-left font-bold" itemProp="organization">
                      PT Wulandari Lestari
                    </h4>
                    <div className="flex items-baseline justify-between mb-1">
                      <h4 className="font-semibold" itemProp="jobTitle">
                        Administrasi Proyek
                      </h4>
                      <span
                        className="text-sm text-gray-400"
                        itemProp="startDate"
                      >
                        2015-2016
                      </span>
                    </div>
                  </div>

                  <hr className="border-gray-800" />

                  <div itemProp="roleStatus">
                    <h4 className="text-left font-bold" itemProp="organization">
                      PT Indomarco Prismatama
                    </h4>
                    <div className="flex items-baseline justify-between mb-1">
                      <h4 className="font-semibold" itemProp="jobTitle">
                        Clerk
                      </h4>
                      <span
                        className="text-sm text-gray-400"
                        itemProp="startDate"
                      >
                        2017
                      </span>
                    </div>
                  </div>

                  <hr className="border-gray-800" />

                  <div itemProp="roleStatus">
                    <h4 className="text-left font-bold" itemProp="organization">
                      PT Wulandari Lestari
                    </h4>
                    <div className="flex items-baseline justify-between mb-1">
                      <h4 className="font-semibold" itemProp="jobTitle">
                        Administrasi Proyek
                      </h4>
                      <span
                        className="text-sm text-gray-400"
                        itemProp="startDate"
                      >
                        2017
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default About;
