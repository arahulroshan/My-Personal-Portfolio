import { useRef, useState, type ChangeEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Eye, Upload, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/certifications';

export default function Certifications() {
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const handleImageUpload = (certId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImages((prev) => ({ ...prev, [certId]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const getCertImage = (cert: CertificationItem) =>
    customImages[cert.id] || cert.imageUrl;

  return (
    <section
      id="certifications"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 space-y-3"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
            VERIFIED LEARNING
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Certifications
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
            Completed technical certifications in Python programming and document database systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((cert, idx) => {
            const uploadedImg = getCertImage(cert);
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group interactive-card flex flex-col overflow-hidden rounded-3xl glass-panel-red hover:border-[#FF003C]/70 transition-all duration-300"
              >
                {/* Certificate Visual Preview Slot */}
                <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-[#08080A]">
                  {uploadedImg ? (
                    <img
                      src={uploadedImg}
                      alt={`${cert.title} certificate`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    /* Sculptural Dark Glass Certificate Plate Placeholder */
                    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#16070B] via-[#0B0B0E] to-[#050505] p-6">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-4 rounded-xl border border-[#FF003C]/25"
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono-tabular text-xs font-semibold tracking-[0.18em] text-[#FF003C]">
                          CERTIFICATE {cert.index}
                        </span>
                        <Award className="h-5 w-5 text-[#FF003C]" />
                      </div>
                      <div className="relative z-10">
                        <p className="text-xs tracking-[0.16em] text-[#A1A1AA]">
                          {cert.issuer}
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-white line-clamp-2">
                          {cert.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A1A1AA]">
                      <span className="text-[#FF003C] font-semibold">{cert.issuer}</span>
                      {cert.meta.map((m) => (
                        <span key={m} className="inline-flex items-center gap-2">
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular text-white/85">{m}</span>
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {cert.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {cert.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#FF003C] px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-white shadow-[0_0_20px_rgba(255,0,60,0.4)] hover:bg-[#FF1744] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Certificate</span>
                    </button>

                    <input
                      ref={(el) => {
                        fileInputsRef.current[cert.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(cert.id, e)}
                      className="hidden"
                      aria-label={`Upload image for ${cert.title}`}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[cert.id]?.click()}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-white hover:border-[#FF003C]/65 hover:bg-[#FF003C]/10 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#FF003C]" />
                      <span>{uploadedImg ? 'Replace Image' : 'Attach Image'}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#FF003C]/50 bg-[#0B0B0E] p-6 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/80 text-white hover:border-[#FF003C]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-xs font-semibold tracking-[0.18em] text-[#FF003C]">
                {activeCert.issuer}
              </p>
              <h3
                id="cert-modal-title"
                className="mt-1 font-display text-2xl font-bold text-white pr-10"
              >
                {activeCert.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-[#060608]">
                {getCertImage(activeCert) ? (
                  <img
                    src={getCertImage(activeCert) as string}
                    alt={`${activeCert.title} preview`}
                    referrerPolicy="no-referrer"
                    className="max-h-[420px] w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-14 px-6 text-center bg-gradient-to-br from-[#16070B] via-[#0B0B0E] to-[#050505]">
                    <Award className="h-12 w-12 text-[#FF003C] mb-4" />
                    <p className="font-display text-xl font-semibold text-white">
                      {activeCert.title}
                    </p>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      {activeCert.meta.join(' · ')}
                    </p>
                    <p className="mt-4 max-w-md text-xs text-[#A1A1AA]">
                      Use &ldquo;Attach Image&rdquo; or configure <code className="text-white">imageUrl</code> in{' '}
                      <code className="text-white">src/data/certifications.ts</code> to display your scanned certificate file.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
